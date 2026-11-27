import { useEffect, useState } from "react";
import Alerta from "../components/Alerta";
import ArmaFogoForm from "../components/ArmaFogoForm";
import ArmaFogoList from "../components/ArmaFogoList";
import { useAuth } from "../context/useAuth";
import api from "../services/api";
import type { ArmaFogo, ArmaFogoDados } from "../types/ArmaFogo";
import { mensagemErro } from "../utils/erro";

function ArmasFogoPage() {
  const { isAdmin } = useAuth();
  const [armas, setArmas] = useState<ArmaFogo[]>([]);
  const [editando, setEditando] = useState<ArmaFogo | null>(null);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function carregar() {
    try {
      const resposta = await api.get<ArmaFogo[]>("/armas-fogo");
      setArmas(resposta.data);
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function salvar(dados: ArmaFogoDados) {
    try {
      if (editando) await api.put(`/armas-fogo/${editando.id}`, dados);
      else await api.post("/armas-fogo", dados);
      setErro("");
      setSucesso(editando ? "Arma de fogo atualizada com sucesso!" : "Arma de fogo registrada com sucesso!");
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
      await api.delete(`/armas-fogo/${id}`);
      if (editando?.id === id) setEditando(null);
      setErro("");
      setSucesso("Arma de fogo excluída.");
      await carregar();
    } catch (e) {
      setSucesso("");
      setErro(mensagemErro(e));
    }
  }

  return (
    <section>
      <h2>Estoque de Armas de Fogo</h2>
      <Alerta tipo="erro" mensagem={erro} />
      <Alerta tipo="sucesso" mensagem={sucesso} />

      {isAdmin && (
        <ArmaFogoForm armaFogoEditando={editando} onSalvar={salvar} onCancelar={() => setEditando(null)} />
      )}

      <div className="card">
        <ArmaFogoList armas={armas} podeEditar={isAdmin} onEditar={setEditando} onExcluir={excluir} />
      </div>
    </section>
  );
}

export default ArmasFogoPage;
