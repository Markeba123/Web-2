package br.ueg.trindade.service;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.ueg.trindade.dto.LoginRequest;
import br.ueg.trindade.dto.LoginResponse;
import br.ueg.trindade.model.Permissao;
import br.ueg.trindade.model.Usuario;
import br.ueg.trindade.repository.UsuarioRepository;
import br.ueg.trindade.security.JwtService;

@Service
public class AuthService {
    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional(readOnly = true)
    public LoginResponse login(LoginRequest req) {
        // O cadastro grava o username sem espaços nas pontas; aqui fazemos o mesmo
        String username = req.username() == null ? "" : req.username().trim();
        Usuario usuario = usuarioRepository.findByUsername(username)
                .filter(u -> u.getSenha() != null && passwordEncoder.matches(req.senha(), u.getSenha()))
                .orElseThrow(() -> new BadCredentialsException("Usuário ou senha inválidos"));

        var permissoes = usuario.getPermissoes().stream().map(Permissao::getNome).toList();
        String token = jwtService.gerarToken(usuario.getUsername(), permissoes);
        return new LoginResponse(token, usuario.getUsername(), usuario.getNome(), permissoes);
    }
}
