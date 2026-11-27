package br.ueg.trindade.dto;

/** clienteId: só é considerado para ADMIN (cliente comum sempre compra para si). status: usado na atualização. */
public record PedidoRequest(Long clienteId, String status) {
}
