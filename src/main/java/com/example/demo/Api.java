package com.example.demo;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController 
@RequestMapping("/api")
public class Api {
    
    @GetMapping("/usuarios")
    public List<Usuario> getAllUsuariosWithClass() {
        List<Usuario> users = new ArrayList<>();
        users.add(new Usuario("João","joao123","senha123","joao@example.com"));
        users.add(new Usuario("Maria","maria456","senha456","maria@example.com"));
        return users;
    }
    
    @GetMapping("/permissoes")
    public List<Permissao> getPermissoes() {
        List<Permissao> permissoes = new ArrayList<>();
        permissoes.add(new Permissao(1L, "ADMIN", "Acesso total ao sistema"));
        permissoes.add(new Permissao(2L, "USER", "Acesso restrito a visualização"));
        return permissoes;
    }
    
    @GetMapping("/inimigos")
    public List<Inimigo> getInimigos() {
        List<Inimigo> inimigos = new ArrayList<>();
        inimigos.add(new Inimigo(1L, "Dr. Salvador", "Headshots / Escopeta"));
        inimigos.add(new Inimigo(2L, "Garrador", "Plaga nas costas / Som"));
        inimigos.add(new Inimigo(3L, "Regenerador", "Rifle Térmico"));
        return inimigos;
    }
}
