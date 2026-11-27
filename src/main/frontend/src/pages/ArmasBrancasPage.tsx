import { useEffect, useState } from "react";
import Alerta from "../components/Alerta";
import ArmaBrancaForm from "../components/ArmaBrancaForm";
import ArmaBrancaList from "../components/ArmaBrancaList";
import { useAuth } from "../context/useAuth";
import api from "../services/api";
import type { ArmaBranca, ArmaBrancaDados } from "../types/ArmaBranca";
import { mensagemErro } from "../utils/erro";

function ArmasBrancasPage() {
  const { isAdmin } = useAuth();
  const [armas, setArmas] = useState<ArmaBranca[]>([]);
  const [editando, setEditando] = useState<ArmaBranca | null>(null);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function carregar() {
    try {
      const resposta = await api.get<ArmaBranca[]>("/armas-brancas");
      setArmas(resposta.data);
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function salvar(dados: ArmaBrancaDados) {
    try {
      if (editando) await api.put(`/armas-brancas/${editando.id}`, dados);
      else await api.post("/armas-brancas", dados);
      setErro("");
      setSucesso(editando ? "Arma branca atualizada com sucesso!" : "Arma branca registrada com sucesso!");
      setEditando(null);
      await carregar(); // recarrega a lista após a operação
    } catch (e) {
      setSucesso("");
      setErro(mensagemErro(e));
    }
  }

  async function excluir(id: number) {
    if (!window.confirm("Tem certeza que deseja excluir este item?")) return;
    try {
      await api.delete(`/armas-brancas/${id}`);
      if (editando?.id === id) setEditando(null);
      setErro("");
      setSucesso("Arma branca excluída.");
      await carregar();
    } catch (e) {
      setSucesso("");
      setErro(mensagemErro(e));
    }
  }

  return (
    <section>
      <h2>Estoque de Armas Brancas</h2>
      <Alerta tipo="erro" mensagem={erro} />
      <Alerta tipo="sucesso" mensagem={sucesso} />

      {isAdmin && (
        <ArmaBrancaForm armaBrancaEditando={editando} onSalvar={salvar} onCancelar={() => setEditando(null)} />
      )}

      <div className="card">
        <ArmaBrancaList armas={armas} podeEditar={isAdmin} onEditar={setEditando} onExcluir={excluir} />
      </div>
    </section>
  );
}

export default ArmasBrancasPage;
