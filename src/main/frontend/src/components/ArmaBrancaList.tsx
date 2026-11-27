import type { ArmaBranca } from "../types/ArmaBranca";
import ArmaBrancaItem from "./ArmaBrancaItem";

interface Props {
  armas: ArmaBranca[];
  podeEditar: boolean;
  onEditar: (armaBranca: ArmaBranca) => void;
  onExcluir: (id: number) => void;
}

function ArmaBrancaList({ armas, podeEditar, onEditar, onExcluir }: Props) {
  return (
    <table className="tabela">
      <thead>
        <tr>
          <th>Nome do Item</th>
          <th>Preço Unitário</th>
          <th>Qtd. em Estoque</th>
          {podeEditar && <th>Ações</th>}
        </tr>
      </thead>
      <tbody>
        {armas.length === 0 ? (
          <tr>
            <td colSpan={podeEditar ? 4 : 3} className="sem-dados">Nenhuma arma branca cadastrada no estoque até o momento.</td>
          </tr>
        ) : (
          armas.map((armaBranca) => (
            <ArmaBrancaItem key={armaBranca.id} armaBranca={armaBranca} podeEditar={podeEditar} onEditar={onEditar} onExcluir={onExcluir} />
          ))
        )}
      </tbody>
    </table>
  );
}

export default ArmaBrancaList;
