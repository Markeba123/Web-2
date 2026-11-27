import { useEffect, useState, type FormEvent } from "react";
import type { Pedido, PedidoDados, StatusPedido } from "../types/Pedido";
import type { Usuario } from "../types/Usuario";

interface Props {
  pedidoEditando: Pedido | null;
  clientes: Usuario[]; // preenchido apenas para ADMIN
  isAdmin: boolean;
  onSalvar: (dados: PedidoDados) => void | Promise<void>;
  onCancelar: () => void;
}

function PedidoForm({ pedidoEditando, clientes, isAdmin, onSalvar, onCancelar }: Props) {
  const [clienteId, setClienteId] = useState("");
  const [status, setStatus] = useState<StatusPedido>("ABERTO");

  useEffect(() => {
    setClienteId("");
    setStatus(pedidoEditando?.status ?? "ABERTO");
  }, [pedidoEditando]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (pedidoEditando) await onSalvar({ status });
    else await onSalvar(clienteId ? { clienteId: Number(clienteId) } : {});
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h3>{pedidoEditando ? `Alterar status do pedido #${pedidoEditando.id}` : "Novo Pedido"}</h3>

      {!pedidoEditando && isAdmin && (
        <div className="form-group">
          <label htmlFor="cliente">Cliente:</label>
          <select id="cliente" value={clienteId} onChange={(e) => setClienteId(e.target.value)}>
            <option value="">Eu mesmo</option>
            {clientes.map((c) => (
              <option key={c.id} value={c.id}>{c.nome} (@{c.username})</option>
            ))}
          </select>
        </div>
      )}

      {!pedidoEditando && !isAdmin && <p className="dica">O pedido será aberto no seu nome. Depois, adicione os itens em “Itens do Pedido”.</p>}

      {pedidoEditando && (
        <div className="form-group">
          <label htmlFor="status">Status:</label>
          <select id="status" value={status} onChange={(e) => setStatus(e.target.value as StatusPedido)}>
            <option value="ABERTO">ABERTO</option>
            <option value="FINALIZADO">FINALIZADO</option>
            <option value="CANCELADO">CANCELADO (devolve ao estoque)</option>
          </select>
        </div>
      )}

      <div className="form-acoes">
        <button type="submit" className="btn-salvar">{pedidoEditando ? "Salvar status" : "Abrir Pedido"}</button>
        {pedidoEditando && <button type="button" onClick={onCancelar}>Cancelar edição</button>}
      </div>
    </form>
  );
}

export default PedidoForm;
