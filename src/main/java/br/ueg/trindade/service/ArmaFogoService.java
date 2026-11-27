package br.ueg.trindade.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.ueg.trindade.exception.RecursoNaoEncontradoException;
import br.ueg.trindade.exception.RegraNegocioException;
import br.ueg.trindade.model.ArmaFogo;
import br.ueg.trindade.repository.ArmaFogoRepository;

@Service
public class ArmaFogoService {
    private final ArmaFogoRepository armaFogoRepository;

    public ArmaFogoService(ArmaFogoRepository armaFogoRepository) {
        this.armaFogoRepository = armaFogoRepository;
    }

    @Transactional(readOnly = true)
    public List<ArmaFogo> listarTodos() {
        return armaFogoRepository.findAll();
    }

    @Transactional(readOnly = true)
    public ArmaFogo buscarPorId(Long id) {
        return armaFogoRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Arma de fogo não encontrada"));
    }

    @Transactional
    public ArmaFogo criar(ArmaFogo armaFogo) {
        armaFogo.setId(null);
        validar(armaFogo);
        return armaFogoRepository.save(armaFogo);
    }

    @Transactional
    public ArmaFogo atualizar(Long id, ArmaFogo atualizada) {
        ArmaFogo armaFogo = buscarPorId(id);
        validar(atualizada);
        armaFogo.setNome(atualizada.getNome());
        armaFogo.setPreco(atualizada.getPreco());
        armaFogo.setQtdEstoque(atualizada.getQtdEstoque());
        return armaFogoRepository.save(armaFogo);
    }

    @Transactional
    public void excluir(Long id) {
        ArmaFogo armaFogo = buscarPorId(id);
        armaFogoRepository.delete(armaFogo);
        armaFogoRepository.flush(); // falha aqui se a arma já foi vendida em algum pedido
    }

    // Regras de negócio (como no Armas-Web): nome preenchido, preço > 0 e estoque >= 0
    private void validar(ArmaFogo a) {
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
