import { useEffect, useState } from "react";
import Alerta from "../components/Alerta";
import PedidoForm from "../components/PedidoForm";
import PedidoList from "../components/PedidoList";
import { useAuth } from "../context/useAuth";
import api from "../services/api";
import type { Pedido, PedidoDados } from "../types/Pedido";
import type { Usuario } from "../types/Usuario";
import { mensagemErro } from "../utils/erro";

function PedidosPage() {
  const { isAdmin } = useAuth();
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [clientes, setClientes] = useState<Usuario[]>([]);
  const [editando, setEditando] = useState<Pedido | null>(null);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function carregar() {
    try {
      const resposta = await api.get<Pedido[]>("/pedidos");
      setPedidos(resposta.data);
      if (isAdmin) {
        const u = await api.get<Usuario[]>("/usuarios");
        setClientes(u.data);
      }
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function salvar(dados: PedidoDados) {
    try {
      if (editando) await api.put(`/pedidos/${editando.id}`, dados);
      else await api.post("/pedidos", dados);
      setErro("");
      setSucesso(editando ? "Pedido atualizado com sucesso!" : "Pedido aberto! Adicione os itens em “Itens do Pedido”.");
      setEditando(null);
      await carregar();
    } catch (e) {
      setSucesso("");
      setErro(mensagemErro(e));
    }
  }

  async function excluir(id: number) {
    if (!window.confirm("Tem certeza que deseja excluir este pedido?")) return;
    try {
      await api.delete(`/pedidos/${id}`);
      if (editando?.id === id) setEditando(null);
      setErro("");
      setSucesso("Pedido excluído.");
      await carregar();
    } catch (e) {
      setSucesso("");
      setErro(mensagemErro(e));
    }
  }

  return (
    <section>
      <h2>Pedidos</h2>
      <Alerta tipo="erro" mensagem={erro} />
      <Alerta tipo="sucesso" mensagem={sucesso} />
      <PedidoForm
        pedidoEditando={editando}
        clientes={clientes}
        isAdmin={isAdmin}
        onSalvar={salvar}
        onCancelar={() => setEditando(null)}
      />
      <div className="card">
        <PedidoList pedidos={pedidos} onEditar={setEditando} onExcluir={excluir} />
      </div>
    </section>
  );
}

export default PedidosPage;
