import type { ArmaFogo } from "../types/ArmaFogo";
import ArmaFogoItem from "./ArmaFogoItem";

interface Props {
  armas: ArmaFogo[];
  podeEditar: boolean;
  onEditar: (armaFogo: ArmaFogo) => void;
  onExcluir: (id: number) => void;
}

function ArmaFogoList({ armas, podeEditar, onEditar, onExcluir }: Props) {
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
            <td colSpan={podeEditar ? 4 : 3} className="sem-dados">Nenhuma arma de fogo cadastrada no estoque até o momento.</td>
          </tr>
        ) : (
          armas.map((armaFogo) => (
            <ArmaFogoItem key={armaFogo.id} armaFogo={armaFogo} podeEditar={podeEditar} onEditar={onEditar} onExcluir={onExcluir} />
          ))
        )}
      </tbody>
    </table>
  );
}

export default ArmaFogoList;
