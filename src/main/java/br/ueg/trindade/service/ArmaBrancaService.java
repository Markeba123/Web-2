package br.ueg.trindade.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.ueg.trindade.exception.RecursoNaoEncontradoException;
import br.ueg.trindade.exception.RegraNegocioException;
import br.ueg.trindade.model.ArmaBranca;
import br.ueg.trindade.repository.ArmaBrancaRepository;

@Service
public class ArmaBrancaService {
    private final ArmaBrancaRepository armaBrancaRepository;

    public ArmaBrancaService(ArmaBrancaRepository armaBrancaRepository) {
        this.armaBrancaRepository = armaBrancaRepository;
    }

    @Transactional(readOnly = true)
    public List<ArmaBranca> listarTodos() {
        return armaBrancaRepository.findAll();
    }

    @Transactional(readOnly = true)
    public ArmaBranca buscarPorId(Long id) {
        return armaBrancaRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Arma branca não encontrada"));
    }

    @Transactional
    public ArmaBranca criar(ArmaBranca armaBranca) {
        armaBranca.setId(null);
        validar(armaBranca);
        return armaBrancaRepository.save(armaBranca);
    }

    @Transactional
    public ArmaBranca atualizar(Long id, ArmaBranca atualizada) {
        ArmaBranca armaBranca = buscarPorId(id);
        validar(atualizada);
        armaBranca.setNome(atualizada.getNome());
        armaBranca.setPreco(atualizada.getPreco());
        armaBranca.setQtdEstoque(atualizada.getQtdEstoque());
        return armaBrancaRepository.save(armaBranca);
    }

    @Transactional
    public void excluir(Long id) {
        ArmaBranca armaBranca = buscarPorId(id);
        armaBrancaRepository.delete(armaBranca);
        armaBrancaRepository.flush(); // falha aqui se a arma já foi vendida em algum pedido
    }

    // Regras de negócio (como no Armas-Web): nome preenchido, preço > 0 e estoque >= 0
    private void validar(ArmaBranca a) {
        if (a.getNome() == null || a.getNome().isBlank()) {
            throw new RegraNegocioException("O nome é obrigatório");
        }
        if (a.getPreco() == null || a.getPreco().compareTo(BigDecimal.ZERO) <= 0) {
            throw new RegraNegocioException("O preço deve ser maior que zero");
        }
        if (a.getQtdEstoque() == null || a.getQtdEstoque() < 0) {
            throw new RegraNegocioException("A quantidade em estoque não pode ser negativa");
        }
        a.setNome(a.getNome().trim());
    }
}
