package br.ueg.trindade.service;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.ueg.trindade.dto.ItemPedidoRequest;
import br.ueg.trindade.exception.RecursoNaoEncontradoException;
import br.ueg.trindade.exception.RegraNegocioException;
import br.ueg.trindade.model.ItemPedido;
import br.ueg.trindade.model.Pedido;
import br.ueg.trindade.repository.ItemPedidoRepository;
import br.ueg.trindade.security.AuthUtil;

@Service
public class ItemPedidoService {
    private final ItemPedidoRepository itemPedidoRepository;
    private final PedidoService pedidoService;
    private final EstoqueService estoqueService;

    public ItemPedidoService(ItemPedidoRepository itemPedidoRepository,
                             PedidoService pedidoService,
                             EstoqueService estoqueService) {
        this.itemPedidoRepository = itemPedidoRepository;
        this.pedidoService = pedidoService;
        this.estoqueService = estoqueService;
    }

    @Transactional(readOnly = true)
    public List<ItemPedido> listar(Authentication auth) {
        return AuthUtil.isAdmin(auth)
                ? itemPedidoRepository.findAllByOrderByIdDesc()
                : itemPedidoRepository.findByPedidoClienteUsernameOrderByIdDesc(auth.getName());
    }

    @Transactional(readOnly = true)
    public ItemPedido buscarPorId(Long id, Authentication auth) {
        return buscarComAcesso(id, auth);
    }

    @Transactional
    public ItemPedido criar(ItemPedidoRequest req, Authentication auth) {
        Pedido pedido = pedidoService.buscarComAcesso(req.pedidoId(), auth);
        exigirAberto(pedido);

        ItemPedido item = new ItemPedido();
        item.setPedido(pedido);
        // Regra de negócio: valida estoque, baixa a quantidade e grava o preço atual
        estoqueService.baixar(item, req.armaFogoId(), req.armaBrancaId(), req.quantidade());

        ItemPedido salvo = itemPedidoRepository.save(item);
        pedido.getItens().add(salvo);
        return salvo;
    }

    @Transactional
    public ItemPedido atualizar(Long id, ItemPedidoRequest req, Authentication auth) {
        ItemPedido item = buscarComAcesso(id, auth);
        Pedido pedido = item.getPedido();
        exigirAberto(pedido);
        if (!pedido.getId().equals(req.pedidoId())) {
            throw new RegraNegocioException("Não é possível mover o item para outro pedido");
        }
        // Devolve o estoque antigo e aplica o novo (se falhar, a transação inteira é desfeita)
        estoqueService.devolver(item);
        estoqueService.baixar(item, req.armaFogoId(), req.armaBrancaId(), req.quantidade());
        return itemPedidoRepository.save(item);
    }

    @Transactional
    public void excluir(Long id, Authentication auth) {
        ItemPedido item = buscarComAcesso(id, auth);
        Pedido pedido = item.getPedido();
        exigirAberto(pedido);
        estoqueService.devolver(item);
        pedido.getItens().remove(item);
        itemPedidoRepository.delete(item);
    }

    private ItemPedido buscarComAcesso(Long id, Authentication auth) {
        ItemPedido item = itemPedidoRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Item não encontrado"));
        pedidoService.buscarComAcesso(item.getPedido().getId(), auth); // valida dono do pedido
        return item;
    }

    private void exigirAberto(Pedido pedido) {
        if (!Pedido.ABERTO.equals(pedido.getStatus())) {
            throw new RegraNegocioException("Só é possível alterar itens de pedidos ABERTOS");
        }
    }
}
