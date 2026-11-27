package br.ueg.trindade.config;

import java.math.BigDecimal;
import java.util.HashSet;
import java.util.Set;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import br.ueg.trindade.model.ArmaBranca;
import br.ueg.trindade.model.ArmaFogo;
import br.ueg.trindade.model.Permissao;
import br.ueg.trindade.model.Usuario;
import br.ueg.trindade.repository.ArmaBrancaRepository;
import br.ueg.trindade.repository.ArmaFogoRepository;
import br.ueg.trindade.repository.PermissaoRepository;
import br.ueg.trindade.repository.UsuarioRepository;

/** Carga inicial: permissões ADMIN/CLIENTE, usuário administrador e alguns itens de exemplo. */
@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner carregarDadosIniciais(PermissaoRepository permissaoRepository,
                                            UsuarioRepository usuarioRepository,
                                            ArmaFogoRepository armaFogoRepository,
                                            ArmaBrancaRepository armaBrancaRepository,
                                            PasswordEncoder passwordEncoder,
                                            @Value("${app.admin.username}") String adminUsername,
                                            @Value("${app.admin.password}") String adminSenha) {
        return args -> {
            Permissao admin = permissaoRepository.findByNome("ADMIN")
                    .orElseGet(() -> permissaoRepository.save(new Permissao("ADMIN", "Acesso total ao sistema")));
            permissaoRepository.findByNome("CLIENTE")
                    .orElseGet(() -> permissaoRepository.save(new Permissao("CLIENTE", "Consulta o catálogo e faz pedidos")));

            if (!usuarioRepository.existsByUsername(adminUsername)) {
                Usuario u = new Usuario();
                u.setNome("Administrador");
                u.setUsername(adminUsername);
                u.setSenha(passwordEncoder.encode(adminSenha));
                u.setEmail("admin@markins.com");
                u.setCpf("00000000000");
                u.setIdade(30);
                u.setPermissoes(new HashSet<>(Set.of(admin)));
                usuarioRepository.save(u);
            }

            if (armaFogoRepository.count() == 0) {
                armaFogoRepository.save(new ArmaFogo("Pistola 9mm Compacta", new BigDecimal("4500.00"), 10));
                armaFogoRepository.save(new ArmaFogo("Revólver .38 Cano Curto", new BigDecimal("3800.00"), 6));
            }
            if (armaBrancaRepository.count() == 0) {
                armaBrancaRepository.save(new ArmaBranca("Faca Tática", new BigDecimal("180.00"), 25));
                armaBrancaRepository.save(new ArmaBranca("Machete 18 polegadas", new BigDecimal("120.00"), 15));
            }
        };
    }
}
