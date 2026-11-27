import type { ArmaBranca } from "../types/ArmaBranca";
import { formatarMoeda } from "../utils/formatar";

interface Props {
  armaBranca: ArmaBranca;
  podeEditar: boolean;
  onEditar: (armaBranca: ArmaBranca) => void;
  onExcluir: (id: number) => void;
}

function ArmaBrancaItem({ armaBranca, podeEditar, onEditar, onExcluir }: Props) {
  return (
    <tr>
      <td>{armaBranca.nome}</td>
      <td>{formatarMoeda(armaBranca.preco)}</td>
      <td>{armaBranca.qtdEstoque}</td>
      {podeEditar && (
        <td className="acoes">
          <button onClick={() => onEditar(armaBranca)}>Editar</button>
          <button className="danger" onClick={() => onExcluir(armaBranca.id)}>Excluir</button>
        </td>
      )}
    </tr>
  );
}

export default ArmaBrancaItem;
