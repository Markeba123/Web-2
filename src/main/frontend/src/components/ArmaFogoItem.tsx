import type { ArmaFogo } from "../types/ArmaFogo";
import { formatarMoeda } from "../utils/formatar";

interface Props {
  armaFogo: ArmaFogo;
  podeEditar: boolean;
  onEditar: (armaFogo: ArmaFogo) => void;
  onExcluir: (id: number) => void;
}

function ArmaFogoItem({ armaFogo, podeEditar, onEditar, onExcluir }: Props) {
  return (
    <tr>
      <td>{armaFogo.nome}</td>
      <td>{formatarMoeda(armaFogo.preco)}</td>
      <td>{armaFogo.qtdEstoque}</td>
      {podeEditar && (
        <td className="acoes">
          <button onClick={() => onEditar(armaFogo)}>Editar</button>
          <button className="danger" onClick={() => onExcluir(armaFogo.id)}>Excluir</button>
        </td>
      )}
    </tr>
  );
}

export default ArmaFogoItem;
