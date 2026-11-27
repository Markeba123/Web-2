package br.ueg.trindade.service;

import org.springframework.stereotype.Service;

import br.ueg.trindade.exception.RecursoNaoEncontradoException;
import br.ueg.trindade.exception.RegraNegocioException;
import br.ueg.trindade.model.ArmaBranca;
import br.ueg.trindade.model.ArmaFogo;
import br.ueg.trindade.model.ItemPedido;
import br.ueg.trindade.repository.ArmaBrancaRepository;
import br.ueg.trindade.repository.ArmaFogoRepository;

/**
 * Regras de estoque: vincular a arma ao item (baixando o estoque) e devolver ao estoque.
 * Deve ser chamado dentro de uma transação (as armas são atualizadas por dirty checking).
 */
@Service
public class EstoqueService {
    private final ArmaFogoRepository armaFogoRepository;
    private final ArmaBrancaRepository armaBrancaRepository;

    public EstoqueService(ArmaFogoRepository armaFogoRepository, ArmaBrancaRepository armaBrancaRepository) {
        this.armaFogoRepository = armaFogoRepository;
        this.armaBrancaRepository = armaBrancaRepository;
    }

    /** Vincula a arma escolhida (fogo OU branca) ao item, grava o preço atual e baixa o estoque. */
    public void baixar(ItemPedido item, Long armaFogoId, Long armaBrancaId, int quantidade) {
        if ((armaFogoId == null) == (armaBrancaId == null)) {
            throw new RegraNegocioException("Informe uma arma de fogo ou uma arma branca (apenas uma)");
        }
        if (armaFogoId != null) {
            ArmaFogo arma = armaFogoRepository.findById(armaFogoId)
                    .orElseThrow(() -> new RecursoNaoEncontradoException("Arma de fogo não encontrada"));
            verificar(arma.getQtdEstoque(), quantidade, arma.getNome());
            arma.setQtdEstoque(arma.getQtdEstoque() - quantidade);
            item.setArmaFogo(arma);
            item.setArmaBranca(null);
            item.setPrecoUnitario(arma.getPreco());
        } else {
            ArmaBranca arma = armaBrancaRepository.findById(armaBrancaId)
                    .orElseThrow(() -> new RecursoNaoEncontradoException("Arma branca não encontrada"));
            verificar(arma.getQtdEstoque(), quantidade, arma.getNome());
            arma.setQtdEstoque(arma.getQtdEstoque() - quantidade);
            item.setArmaBranca(arma);
            item.setArmaFogo(null);
            item.setPrecoUnitario(arma.getPreco());
        }
        item.setQuantidade(quantidade);
    }

    /** Devolve ao estoque a quantidade do item (usado ao editar/excluir item ou cancelar pedido). */
    public void devolver(ItemPedido item) {
        if (item.getQuantidade() == null) return;
        if (item.getArmaFogo() != null) {
            ArmaFogo a = item.getArmaFogo();
            a.setQtdEstoque(a.getQtdEstoque() + item.getQuantidade());
        } else if (item.getArmaBranca() != null) {
            ArmaBranca a = item.getArmaBranca();
            a.setQtdEstoque(a.getQtdEstoque() + item.getQuantidade());
        }
    }

    private void verificar(int disponivel, int pedido, String nome) {
        if (pedido > disponivel) {
            throw new RegraNegocioException(
                    "Estoque insuficiente para \"" + nome + "\": disponível " + disponivel + ", solicitado " + pedido);
        }
    }
}
