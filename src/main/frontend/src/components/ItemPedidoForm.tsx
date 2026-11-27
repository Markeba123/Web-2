import { useEffect, useState, type FormEvent } from "react";
import type { ArmaBranca } from "../types/ArmaBranca";
import type { ArmaFogo } from "../types/ArmaFogo";
import type { ItemPedido, ItemPedidoDados, TipoArma } from "../types/ItemPedido";
import type { Pedido } from "../types/Pedido";
import { formatarMoeda } from "../utils/formatar";

interface Props {
  itemEditando: ItemPedido | null;
  pedidosAbertos: Pedido[];
  armasFogo: ArmaFogo[];
  armasBrancas: ArmaBranca[];
  onSalvar: (dados: ItemPedidoDados) => void | Promise<void>;
  onCancelar: () => void;
}

function ItemPedidoForm({ itemEditando, pedidosAbertos, armasFogo, armasBrancas, onSalvar, onCancelar }: Props) {
  const [pedidoId, setPedidoId] = useState("");
  const [tipo, setTipo] = useState<TipoArma>("FOGO");
  const [armaId, setArmaId] = useState("");
  const [quantidade, setQuantidade] = useState("1");

  useEffect(() => {
    setPedidoId(itemEditando ? String(itemEditando.pedidoId) : "");
    setTipo(itemEditando?.tipoArma ?? "FOGO");
    setArmaId(itemEditando ? String(itemEditando.armaId) : "");
    setQuantidade(itemEditando ? String(itemEditando.quantidade) : "1");
  }, [itemEditando]);

  const armas = tipo === "FOGO" ? armasFogo : armasBrancas;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const dados: ItemPedidoDados = { pedidoId: Number(pedidoId), quantidade: Number(quantidade) };
    if (tipo === "FOGO") dados.armaFogoId = Number(armaId);
    else dados.armaBrancaId = Number(armaId);
    await onSalvar(dados);
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h3>{itemEditando ? `Editar item #${itemEditando.id}` : "Adicionar Item ao Pedido"}</h3>

      <div className="form-group">
        <label htmlFor="pedido">Pedido (somente ABERTOS):</label>
        <select id="pedido" required disabled={!!itemEditando} value={pedidoId} onChange={(e) => setPedidoId(e.target.value)}>
          <option value="">Selecione...</option>
          {pedidosAbertos.map((p) => (
            <option key={p.id} value={p.id}>#{p.id} — {p.cliente.nome}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="tipo">Tipo de arma:</label>
        <select id="tipo" value={tipo} onChange={(e) => { setTipo(e.target.value as TipoArma); setArmaId(""); }}>
          <option value="FOGO">Arma de Fogo</option>
          <option value="BRANCA">Arma Branca</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="arma">Arma:</label>
        <select id="arma" required value={armaId} onChange={(e) => setArmaId(e.target.value)}>
          <option value="">Selecione...</option>
          {armas.map((a) => (
            <option key={a.id} value={a.id}>{a.nome} — {formatarMoeda(a.preco)} ({a.qtdEstoque} em estoque)</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="quantidade">Quantidade:</label>
        <input id="quantidade" required type="number" min="1" step="1" value={quantidade} onChange={(e) => setQuantidade(e.target.value)} />
      </div>

      <div className="form-acoes">
        <button type="submit" className="btn-salvar">{itemEditando ? "Salvar alterações" : "Adicionar Item"}</button>
        {itemEditando && <button type="button" onClick={onCancelar}>Cancelar edição</button>}
      </div>
    </form>
  );
}

export default ItemPedidoForm;
