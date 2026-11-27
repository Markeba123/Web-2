import type { Permissao } from "../types/Permissao";
import { ehProtegida } from "../utils/permissoes";

interface Props {
  permissao: Permissao;
  onEditar: (permissao: Permissao) => void;
  onExcluir: (id: number) => void;
}

function PermissaoItem({ permissao, onEditar, onExcluir }: Props) {
  return (
    <tr>
      <td>{permissao.nome}</td>
      <td>{permissao.descricao}</td>
      <td className="acoes">
        <button onClick={() => onEditar(permissao)}>Editar</button>
        {ehProtegida(permissao.nome) ? (
          <em title="Permissão do sistema">protegida</em>
        ) : (
          <button className="danger" onClick={() => onExcluir(permissao.id)}>Excluir</button>
        )}
      </td>
    </tr>
  );
}

export default PermissaoItem;
