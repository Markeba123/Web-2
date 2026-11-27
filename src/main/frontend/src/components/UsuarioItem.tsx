import type { Usuario } from "../types/Usuario";
import { mascararCpf } from "../utils/formatar";

interface Props {
  usuario: Usuario;
  onEditar: (usuario: Usuario) => void;
  onExcluir: (id: number) => void;
}

function UsuarioItem({ usuario, onEditar, onExcluir }: Props) {
  return (
    <tr>
      <td>{usuario.nome}</td>
      <td>@{usuario.username}</td>
      <td>{usuario.email}</td>
      <td>{mascararCpf(usuario.cpf)}</td>
      <td>{usuario.idade}</td>
      <td>{usuario.permissoes.map((p) => p.nome).join(", ") || "—"}</td>
      <td className="acoes">
        <button onClick={() => onEditar(usuario)}>Editar</button>
        <button className="danger" onClick={() => onExcluir(usuario.id)}>Excluir</button>
      </td>
    </tr>
  );
}

export default UsuarioItem;
