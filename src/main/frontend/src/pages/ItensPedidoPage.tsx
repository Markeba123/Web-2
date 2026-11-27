import { useEffect, useState } from "react";
import Alerta from "../components/Alerta";
import ItemPedidoForm from "../components/ItemPedidoForm";
import ItemPedidoList from "../components/ItemPedidoList";
import api from "../services/api";
import type { ArmaBranca } from "../types/ArmaBranca";
import type { ArmaFogo } from "../types/ArmaFogo";
import type { ItemPedido, ItemPedidoDados } from "../types/ItemPedido";
import type { Pedido } from "../types/Pedido";
import { mensagemErro } from "../utils/erro";

function ItensPedidoPage() {
  const [itens, setItens] = useState<ItemPedido[]>([]);
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [armasFogo, setArmasFogo] = useState<ArmaFogo[]>([]);
  const [armasBrancas, setArmasBrancas] = useState<ArmaBranca[]>([]);
  const [editando, setEditando] = useState<ItemPedido | null>(null);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  // Recarrega tudo: o estoque das armas e o total dos pedidos mudam a cada operação
  async function carregar() {
    try {
      const [i, p, f, b] = await Promise.all([
        api.get<ItemPedido[]>("/itens-pedido"),
        api.get<Pedido[]>("/pedidos"),
        api.get<ArmaFogo[]>("/armas-fogo"),
        api.get<ArmaBranca[]>("/armas-brancas"),
      ]);
      setItens(i.data);
      setPedidos(p.data);
      setArmasFogo(f.data);
      setArmasBrancas(b.data);
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function salvar(dados: ItemPedidoDados) {
    try {
      if (editando) await api.put(`/itens-pedido/${editando.id}`, dados);
      else await api.post("/itens-pedido", dados);
      setErro("");
      setSucesso(editando ? "Item atualizado com sucesso!" : "Item adicionado ao pedido!");
      setEditando(null);
      await carregar();
    } catch (e) {
      setSucesso("");
      setErro(mensagemErro(e));
    }
  }

  async function excluir(id: number) {
    if (!window.confirm("Tem certeza que deseja remover este item? A quantidade volta ao estoque.")) return;
    try {
      await api.delete(`/itens-pedido/${id}`);
      if (editando?.id === id) setEditando(null);
      setErro("");
      setSucesso("Item removido.");
      await carregar();
    } catch (e) {
      setSucesso("");
      setErro(mensagemErro(e));
    }
  }

  const pedidosAbertos = pedidos.filter((p) => p.status === "ABERTO");

  return (
    <section>
      <h2>Itens do Pedido</h2>
      <Alerta tipo="erro" mensagem={erro} />
      <Alerta tipo="sucesso" mensagem={sucesso} />
      <ItemPedidoForm
        itemEditando={editando}
        pedidosAbertos={pedidosAbertos}
        armasFogo={armasFogo}
        armasBrancas={armasBrancas}
        onSalvar={salvar}
        onCancelar={() => setEditando(null)}
      />
      <div className="card">
        <ItemPedidoList
          itens={itens}
          idsPedidosAbertos={pedidosAbertos.map((p) => p.id)}
          onEditar={setEditando}
          onExcluir={excluir}
        />
      </div>
    </section>
  );
}

export default ItensPedidoPage;
