import type { ItemPedido } from "../types/ItemPedido";
import { formatarMoeda } from "../utils/formatar";

interface Props {
  item: ItemPedido;
  editavel: boolean; // só itens de pedidos ABERTOS podem ser alterados
  onEditar: (item: ItemPedido) => void;
  onExcluir: (id: number) => void;
}

function ItemPedidoItem({ item, editavel, onEditar, onExcluir }: Props) {
  return (
    <tr>
      <td>#{item.pedidoId}</td>
      <td>{item.tipoArma === "FOGO" ? "Arma de Fogo" : "Arma Branca"}</td>
      <td>{item.nomeArma}</td>
      <td>{item.quantidade}</td>
      <td>{formatarMoeda(item.precoUnitario)}</td>
      <td>{formatarMoeda(item.subtotal)}</td>
      <td className="acoes">
        {editavel ? (
          <>
            <button onClick={() => onEditar(item)}>Editar</button>
            <button className="danger" onClick={() => onExcluir(item.id)}>Excluir</button>
          </>
        ) : (
          <em>pedido encerrado</em>
        )}
      </td>
    </tr>
  );
}

export default ItemPedidoItem;
