package br.ueg.trindade.dto;

import java.util.List;

public record LoginResponse(String token, String username, String nome, List<String> permissoes) {
}
