package br.ueg.trindade.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

/** Informe armaFogoId OU armaBrancaId (exatamente um). */
public record ItemPedidoRequest(
        @NotNull(message = "Informe o pedido") Long pedidoId,
        Long armaFogoId,
        Long armaBrancaId,
        @NotNull(message = "Informe a quantidade") @Min(value = 1, message = "A quantidade mínima é 1") Integer quantidade) {
}
