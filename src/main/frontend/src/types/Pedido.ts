import type { ItemPedido } from "./ItemPedido";

export type StatusPedido = "ABERTO" | "FINALIZADO" | "CANCELADO";

export interface Pedido {
  id: number;
  cliente: { id: number; nome: string; username: string };
  dataCriacao: string;
  status: StatusPedido;
  itens: ItemPedido[];
  total: number;
}

export interface PedidoDados {
  clienteId?: number;
  status?: StatusPedido;
}
