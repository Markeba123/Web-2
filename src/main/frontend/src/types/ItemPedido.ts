export type TipoArma = "FOGO" | "BRANCA";

export interface ItemPedido {
  id: number;
  pedidoId: number;
  tipoArma: TipoArma;
  armaId: number;
  nomeArma: string;
  quantidade: number;
  precoUnitario: number;
  subtotal: number;
}

export interface ItemPedidoDados {
  pedidoId: number;
  armaFogoId?: number;
  armaBrancaId?: number;
  quantidade: number;
}
