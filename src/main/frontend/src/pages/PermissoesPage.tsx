import { useEffect, useState } from "react";
import Alerta from "../components/Alerta";
import PermissaoForm from "../components/PermissaoForm";
import PermissaoList from "../components/PermissaoList";
import api from "../services/api";
import type { Permissao, PermissaoDados } from "../types/Permissao";
import { mensagemErro } from "../utils/erro";

function PermissoesPage() {
  const [permissoes, setPermissoes] = useState<Permissao[]>([]);
  const [editando, setEditando] = useState<Permissao | null>(null);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function carregar() {
    try {
      const resposta = await api.get<Permissao[]>("/permissoes");
      setPermissoes(resposta.data);
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function salvar(dados: PermissaoDados) {
    try {
      if (editando) await api.put(`/permissoes/${editando.id}`, dados);
      else await api.post("/permissoes", dados);
      setErro("");
      setSucesso(editando ? "Permissão atualizada com sucesso!" : "Permissão cadastrada com sucesso!");
      setEditando(null);
      await carregar();
    } catch (e) {
      setSucesso("");
      setErro(mensagemErro(e));
    }
  }

  async function excluir(id: number) {
    if (!window.confirm("Tem certeza que deseja excluir esta permissão?")) return;
    try {
      await api.delete(`/permissoes/${id}`);
      if (editando?.id === id) setEditando(null);
      setErro("");
      setSucesso("Permissão excluída.");
      await carregar();
    } catch (e) {
      setSucesso("");
      setErro(mensagemErro(e));
    }
  }

  return (
    <section>
      <h2>Permissões</h2>
      <Alerta tipo="erro" mensagem={erro} />
      <Alerta tipo="sucesso" mensagem={sucesso} />
      <PermissaoForm permissaoEditando={editando} onSalvar={salvar} onCancelar={() => setEditando(null)} />
      <div className="card">
        <PermissaoList permissoes={permissoes} onEditar={setEditando} onExcluir={excluir} />
      </div>
    </section>
  );
}

export default PermissoesPage;
