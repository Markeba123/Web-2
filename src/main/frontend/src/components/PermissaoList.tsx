import type { Permissao } from "../types/Permissao";
import PermissaoItem from "./PermissaoItem";

interface Props {
  permissoes: Permissao[];
  onEditar: (permissao: Permissao) => void;
  onExcluir: (id: number) => void;
}

function PermissaoList({ permissoes, onEditar, onExcluir }: Props) {
  return (
    <table className="tabela">
      <thead>
        <tr><th>Nome</th><th>Descrição</th><th>Ações</th></tr>
      </thead>
      <tbody>
        {permissoes.length === 0 ? (
          <tr><td colSpan={3} className="sem-dados">Nenhuma permissão cadastrada.</td></tr>
        ) : (
          permissoes.map((p) => <PermissaoItem key={p.id} permissao={p} onEditar={onEditar} onExcluir={onExcluir} />)
        )}
      </tbody>
    </table>
  );
}

export default PermissaoList;
