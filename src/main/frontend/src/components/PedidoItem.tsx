import type { Pedido } from "../types/Pedido";
import { formatarData, formatarMoeda } from "../utils/formatar";

interface Props {
  pedido: Pedido;
  onEditar: (pedido: Pedido) => void;
  onExcluir: (id: number) => void;
}

function PedidoItem({ pedido, onEditar, onExcluir }: Props) {
  return (
    <tr>
      <td>{pedido.id}</td>
      <td>{pedido.cliente.nome}</td>
      <td>{formatarData(pedido.dataCriacao)}</td>
      <td><span className={`status status-${pedido.status.toLowerCase()}`}>{pedido.status}</span></td>
      <td>
        {pedido.itens.length === 0 ? (
          <em>sem itens</em>
        ) : (
          <ul className="itens-resumo">
            {pedido.itens.map((i) => (
              <li key={i.id}>{i.quantidade}× {i.nomeArma}</li>
            ))}
          </ul>
        )}
      </td>
      <td>{formatarMoeda(pedido.total)}</td>
      <td className="acoes">
        <button onClick={() => onEditar(pedido)}>Editar</button>
        <button className="danger" onClick={() => onExcluir(pedido.id)}>Excluir</button>
      </td>
    </tr>
  );
}

export default PedidoItem;
