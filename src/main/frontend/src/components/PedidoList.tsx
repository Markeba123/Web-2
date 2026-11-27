import type { Pedido } from "../types/Pedido";
import PedidoItem from "./PedidoItem";

interface Props {
  pedidos: Pedido[];
  onEditar: (pedido: Pedido) => void;
  onExcluir: (id: number) => void;
}

function PedidoList({ pedidos, onEditar, onExcluir }: Props) {
  return (
    <table className="tabela">
      <thead>
        <tr><th>Nº</th><th>Cliente</th><th>Data</th><th>Status</th><th>Itens</th><th>Total</th><th>Ações</th></tr>
      </thead>
      <tbody>
        {pedidos.length === 0 ? (
          <tr><td colSpan={7} className="sem-dados">Nenhum pedido registrado até o momento.</td></tr>
        ) : (
          pedidos.map((p) => <PedidoItem key={p.id} pedido={p} onEditar={onEditar} onExcluir={onExcluir} />)
        )}
      </tbody>
    </table>
  );
}

export default PedidoList;
