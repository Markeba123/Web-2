import type { ItemPedido } from "../types/ItemPedido";
import ItemPedidoItem from "./ItemPedidoItem";

interface Props {
  itens: ItemPedido[];
  idsPedidosAbertos: number[];
  onEditar: (item: ItemPedido) => void;
  onExcluir: (id: number) => void;
}

function ItemPedidoList({ itens, idsPedidosAbertos, onEditar, onExcluir }: Props) {
  return (
    <table className="tabela">
      <thead>
        <tr><th>Pedido</th><th>Tipo</th><th>Arma</th><th>Qtd.</th><th>Preço Unit.</th><th>Subtotal</th><th>Ações</th></tr>
      </thead>
      <tbody>
        {itens.length === 0 ? (
          <tr><td colSpan={7} className="sem-dados">Nenhum item de pedido cadastrado.</td></tr>
        ) : (
          itens.map((i) => (
            <ItemPedidoItem
              key={i.id}
              item={i}
              editavel={idsPedidosAbertos.includes(i.pedidoId)}
              onEditar={onEditar}
              onExcluir={onExcluir}
            />
          ))
        )}
      </tbody>
    </table>
  );
}

export default ItemPedidoList;
