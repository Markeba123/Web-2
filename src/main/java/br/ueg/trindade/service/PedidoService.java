package br.ueg.trindade.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.ueg.trindade.dto.PedidoRequest;
import br.ueg.trindade.exception.RecursoNaoEncontradoException;
import br.ueg.trindade.exception.RegraNegocioException;
import br.ueg.trindade.model.ItemPedido;
import br.ueg.trindade.model.Pedido;
import br.ueg.trindade.model.Usuario;
import br.ueg.trindade.repository.PedidoRepository;
import br.ueg.trindade.repository.UsuarioRepository;
import br.ueg.trindade.security.AuthUtil;

@Service
public class PedidoService {
    private final PedidoRepository pedidoRepository;
    private final UsuarioRepository usuarioRepository;
    private final EstoqueService estoqueService;

    public PedidoService(PedidoRepository pedidoRepository,
                         UsuarioRepository usuarioRepository,
                         EstoqueService estoqueService) {
        this.pedidoRepository = pedidoRepository;
        this.usuarioRepository = usuarioRepository;
        this.estoqueService = estoqueService;
    }

    /** ADMIN vê todos os pedidos; cliente comum vê apenas os próprios. */
    @Transactional(readOnly = true)
    public List<Pedido> listar(Authentication auth) {
        return AuthUtil.isAdmin(auth)
                ? pedidoRepository.findAllByOrderByIdDesc()
                : pedidoRepository.findByClienteUsernameOrderByIdDesc(auth.getName());
    }

    @Transactional(readOnly = true)
    public Pedido buscarPorId(Long id, Authentication auth) {
        return buscarComAcesso(id, auth);
    }

    /** Busca o pedido garantindo que o usuário logado pode acessá-lo (404 se for de outro cliente). */
    public Pedido buscarComAcesso(Long id, Authentication auth) {
        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Pedido não encontrado"));
        if (!AuthUtil.isAdmin(auth) && !pedido.getCliente().getUsername().equals(auth.getName())) {
            throw new RecursoNaoEncontradoException("Pedido não encontrado");
        }
        return pedido;
    }

    @Transactional
    public Pedido criar(PedidoRequest req, Authentication auth) {
        Usuario cliente;
        if (AuthUtil.isAdmin(auth) && req.clienteId() != null) {
            cliente = usuarioRepository.findById(req.clienteId())
                    .orElseThrow(() -> new RecursoNaoEncontradoException("Cliente não encontrado"));
        } else {
            cliente = usuarioRepository.findByUsername(auth.getName())
                    .orElseThrow(() -> new RecursoNaoEncontradoException("Cliente não encontrado"));
        }
        Pedido pedido = new Pedido();
        pedido.setCliente(cliente);
        pedido.setDataCriacao(LocalDateTime.now());
        pedido.setStatus(Pedido.ABERTO);
        return pedidoRepository.save(pedido);
    }

    /**
     * Atualiza o status. Regras: só pedidos ABERTOS mudam de status; para finalizar é preciso ter itens;
     * cancelar devolve os itens ao estoque.
     */
    @Transactional
    public Pedido atualizar(Long id, PedidoRequest req, Authentication auth) {
        Pedido pedido = buscarComAcesso(id, auth);
        if (req.status() == null || req.status().isBlank()) {
            throw new RegraNegocioException("Informe o status do pedido");
        }
        String novo = req.status().trim().toUpperCase();
        if (!List.of(Pedido.ABERTO, Pedido.FINALIZADO, Pedido.CANCELADO).contains(novo)) {
            throw new RegraNegocioException("Status inválido: use ABERTO, FINALIZADO ou CANCELADO");
        }
        if (novo.equals(pedido.getStatus())) {
            return pedido;
        }
        if (!Pedido.ABERTO.equals(pedido.getStatus())) {
            throw new RegraNegocioException("Pedido " + pedido.getStatus() + " não pode mais ser alterado");
        }
        if (Pedido.FINALIZADO.equals(novo) && pedido.getItens().isEmpty()) {
            throw new RegraNegocioException("Adicione ao menos um item antes de finalizar o pedido");
        }
        if (Pedido.CANCELADO.equals(novo)) {
            for (ItemPedido item : pedido.getItens()) {
                estoqueService.devolver(item);
            }
        }
        pedido.setStatus(novo);
        return pedidoRepository.save(pedido);
    }

    /** Pedidos finalizados são histórico e não podem ser excluídos; pedidos abertos devolvem o estoque. */
    @Transactional
    public void excluir(Long id, Authentication auth) {
        Pedido pedido = buscarComAcesso(id, auth);
        if (Pedido.FINALIZADO.equals(pedido.getStatus())) {
            throw new RegraNegocioException("Pedidos finalizados não podem ser excluídos");
        }
        if (Pedido.ABERTO.equals(pedido.getStatus())) {
            for (ItemPedido item : pedido.getItens()) {
                estoqueService.devolver(item);
            }
        }
        pedidoRepository.delete(pedido); // cascade remove os itens
    }
}
