import type { Usuario } from "../types/Usuario";
import UsuarioItem from "./UsuarioItem";

interface Props {
  usuarios: Usuario[];
  onEditar: (usuario: Usuario) => void;
  onExcluir: (id: number) => void;
}

function UsuarioList({ usuarios, onEditar, onExcluir }: Props) {
  return (
    <table className="tabela">
      <thead>
        <tr><th>Nome</th><th>Username</th><th>E-mail</th><th>CPF</th><th>Idade</th><th>Permissões</th><th>Ações</th></tr>
      </thead>
      <tbody>
        {usuarios.length === 0 ? (
          <tr><td colSpan={7} className="sem-dados">Nenhum usuário cadastrado.</td></tr>
        ) : (
          usuarios.map((u) => <UsuarioItem key={u.id} usuario={u} onEditar={onEditar} onExcluir={onExcluir} />)
        )}
      </tbody>
    </table>
  );
}

export default UsuarioList;
