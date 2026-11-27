package br.ueg.trindade.service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.ueg.trindade.exception.RecursoNaoEncontradoException;
import br.ueg.trindade.exception.RegraNegocioException;
import br.ueg.trindade.model.Permissao;
import br.ueg.trindade.model.Usuario;
import br.ueg.trindade.repository.PermissaoRepository;
import br.ueg.trindade.repository.UsuarioRepository;

@Service
public class UsuarioService {
    private final UsuarioRepository usuarioRepository;
    private final PermissaoRepository permissaoRepository;
    private final PasswordEncoder passwordEncoder;

    public UsuarioService(UsuarioRepository usuarioRepository,
                          PermissaoRepository permissaoRepository,
                          PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.permissaoRepository = permissaoRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional(readOnly = true)
    public List<Usuario> listarTodos() {
        return usuarioRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Usuario buscarPorId(Long id) {
        return usuarioRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Usuário não encontrado"));
    }

    @Transactional
    public Usuario criar(Usuario usuario) {
        usuario.setId(null);
        validarDados(usuario, null);

        // Regra de negócio: senha obrigatória (mínimo 6 caracteres) e sempre gravada com hash
        if (usuario.getSenha() == null || usuario.getSenha().length() < 6) {
            throw new RegraNegocioException("A senha deve ter pelo menos 6 caracteres");
        }
        usuario.setSenha(passwordEncoder.encode(usuario.getSenha()));

        Set<Permissao> permissoes = resolverPermissoes(usuario.getPermissoes());
        if (permissoes.isEmpty()) {
            // Cliente comum por padrão
            permissaoRepository.findByNome("CLIENTE").ifPresent(permissoes::add);
        }
        usuario.setPermissoes(permissoes);
        return usuarioRepository.save(usuario);
    }

    @Transactional
    public Usuario atualizar(Long id, Usuario atualizado) {
        Usuario usuario = buscarPorId(id);
        validarDados(atualizado, id);

        usuario.setNome(atualizado.getNome());
        usuario.setUsername(atualizado.getUsername());
        usuario.setEmail(atualizado.getEmail());
        usuario.setCpf(atualizado.getCpf());
        usuario.setIdade(atualizado.getIdade());
        usuario.setPermissoes(resolverPermissoes(atualizado.getPermissoes()));

        // Senha é opcional na edição: só troca se vier preenchida
        if (atualizado.getSenha() != null && !atualizado.getSenha().isBlank()) {
            if (atualizado.getSenha().length() < 6) {
                throw new RegraNegocioException("A senha deve ter pelo menos 6 caracteres");
            }
            usuario.setSenha(passwordEncoder.encode(atualizado.getSenha()));
        }
        return usuarioRepository.save(usuario);
    }

    @Transactional
    public void excluir(Long id) {
        Usuario usuario = buscarPorId(id);
        usuarioRepository.delete(usuario);
        usuarioRepository.flush(); // falha aqui se o usuário já tiver pedidos
    }

    /** Regras de negócio herdadas do projeto Armas-Web: maior de idade, CPF com 11 dígitos, dados únicos. */
    private void validarDados(Usuario u, Long idAtual) {
        if (u.getNome() == null || u.getNome().isBlank()
                || u.getUsername() == null || u.getUsername().isBlank()
                || u.getEmail() == null || u.getEmail().isBlank()) {
            throw new RegraNegocioException("Nome, username e e-mail devem ser preenchidos");
        }
        if (u.getIdade() < 18) {
            throw new RegraNegocioException("O usuário deve ter pelo menos 18 anos");
        }

        String cpf = u.getCpf() == null ? "" : u.getCpf().replaceAll("\\D", "");
        if (cpf.length() != 11) {
            throw new RegraNegocioException("CPF inválido: deve conter 11 dígitos numéricos");
        }
        u.setCpf(cpf);
        u.setUsername(u.getUsername().trim());

        usuarioRepository.findByUsername(u.getUsername())
                .filter(outro -> !outro.getId().equals(idAtual))
                .ifPresent(outro -> { throw new RegraNegocioException("Esse username já está em uso"); });
        usuarioRepository.findByCpf(cpf)
                .filter(outro -> !outro.getId().equals(idAtual))
                .ifPresent(outro -> { throw new RegraNegocioException("Esse CPF já está cadastrado"); });
    }

    // O front envia apenas {id} de cada permissão; aqui buscamos as entidades reais
    private Set<Permissao> resolverPermissoes(Set<Permissao> recebidas) {
        Set<Permissao> resolvidas = new HashSet<>();
        if (recebidas == null) return resolvidas;
        for (Permissao p : recebidas) {
            if (p.getId() == null) continue;
            resolvidas.add(permissaoRepository.findById(p.getId())
                    .orElseThrow(() -> new RecursoNaoEncontradoException("Permissão não encontrada: " + p.getId())));
        }
        return resolvidas;
    }
}
