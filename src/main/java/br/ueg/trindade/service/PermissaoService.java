package br.ueg.trindade.service;

import java.util.List;
import java.util.Set;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.ueg.trindade.exception.RecursoNaoEncontradoException;
import br.ueg.trindade.exception.RegraNegocioException;
import br.ueg.trindade.model.Permissao;
import br.ueg.trindade.repository.PermissaoRepository;

@Service
public class PermissaoService {
    /** Permissões usadas pela segurança do sistema: não podem ser excluídas nem renomeadas. */
    public static final Set<String> PROTEGIDAS = Set.of("ADMIN", "CLIENTE");

    private final PermissaoRepository permissaoRepository;

    public PermissaoService(PermissaoRepository permissaoRepository) {
        this.permissaoRepository = permissaoRepository;
    }

    @Transactional(readOnly = true)
    public List<Permissao> listarTodos() {
        return permissaoRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Permissao buscarPorId(Long id) {
        return permissaoRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Permissão não encontrada"));
    }

    @Transactional
    public Permissao criar(Permissao permissao) {
        permissao.setId(null);
        normalizar(permissao);
        validarNomeUnico(permissao.getNome(), null);
        return permissaoRepository.save(permissao);
    }

    @Transactional
    public Permissao atualizar(Long id, Permissao atualizada) {
        Permissao permissao = buscarPorId(id);
        normalizar(atualizada);
        if (PROTEGIDAS.contains(permissao.getNome()) && !permissao.getNome().equals(atualizada.getNome())) {
            throw new RegraNegocioException("A permissão " + permissao.getNome() + " é do sistema e não pode ser renomeada");
        }
        validarNomeUnico(atualizada.getNome(), id);
        permissao.setNome(atualizada.getNome());
        permissao.setDescricao(atualizada.getDescricao());
        return permissaoRepository.save(permissao);
    }

    @Transactional
    public void excluir(Long id) {
        Permissao permissao = buscarPorId(id);
        if (PROTEGIDAS.contains(permissao.getNome())) {
            throw new RegraNegocioException("A permissão " + permissao.getNome() + " é do sistema e não pode ser excluída");
        }
        permissaoRepository.delete(permissao);
        permissaoRepository.flush(); // força a checagem de vínculo com usuários agora
    }

    // Regra de negócio: o nome é salvo em MAIÚSCULAS (vira ROLE_NOME no Spring Security)
    private void normalizar(Permissao p) {
        if (p.getNome() == null || p.getNome().isBlank()) {
            throw new RegraNegocioException("O nome da permissão é obrigatório");
        }
        p.setNome(p.getNome().trim().toUpperCase());
    }

    private void validarNomeUnico(String nome, Long idAtual) {
        permissaoRepository.findByNome(nome)
                .filter(outra -> !outra.getId().equals(idAtual))
                .ifPresent(outra -> { throw new RegraNegocioException("Já existe uma permissão com esse nome"); });
    }
}
