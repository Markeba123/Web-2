import { useEffect, useState } from "react";
import Alerta from "../components/Alerta";
import UsuarioForm from "../components/UsuarioForm";
import UsuarioList from "../components/UsuarioList";
import api from "../services/api";
import type { Permissao } from "../types/Permissao";
import type { Usuario, UsuarioDados } from "../types/Usuario";
import { mensagemErro } from "../utils/erro";

function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [permissoes, setPermissoes] = useState<Permissao[]>([]);
  const [editando, setEditando] = useState<Usuario | null>(null);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function carregar() {
    try {
      const [u, p] = await Promise.all([api.get<Usuario[]>("/usuarios"), api.get<Permissao[]>("/permissoes")]);
      setUsuarios(u.data);
      setPermissoes(p.data);
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function salvar(dados: UsuarioDados) {
    try {
      if (editando) await api.put(`/usuarios/${editando.id}`, dados);
      else await api.post("/usuarios", dados);
      setErro("");
      setSucesso(editando ? "Usuário atualizado com sucesso!" : "Usuário cadastrado com sucesso!");
      setEditando(null);
      await carregar();
    } catch (e) {
      setSucesso("");
      setErro(mensagemErro(e));
    }
  }

  async function excluir(id: number) {
    if (!window.confirm("Tem certeza que deseja excluir este usuário?")) return;
    try {
      await api.delete(`/usuarios/${id}`);
      if (editando?.id === id) setEditando(null);
      setErro("");
      setSucesso("Usuário excluído.");
      await carregar();
    } catch (e) {
      setSucesso("");
      setErro(mensagemErro(e));
    }
  }

  return (
    <section>
      <h2>Usuários</h2>
      <Alerta tipo="erro" mensagem={erro} />
      <Alerta tipo="sucesso" mensagem={sucesso} />
      <UsuarioForm
        usuarioEditando={editando}
        permissoesDisponiveis={permissoes}
        onSalvar={salvar}
        onCancelar={() => setEditando(null)}
      />
      <div className="card">
        <UsuarioList usuarios={usuarios} onEditar={setEditando} onExcluir={excluir} />
      </div>
    </section>
  );
}

export default UsuariosPage;
