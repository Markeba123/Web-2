package br.ueg.trindade.dto;

import jakarta.validation.constraints.NotBlank;

public record LoginRequest(
        @NotBlank(message = "Informe o username") String username,
        @NotBlank(message = "Informe a senha") String senha) {
}
