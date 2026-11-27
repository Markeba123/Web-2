import { useEffect, useState, type FormEvent } from "react";
import type { ArmaBranca, ArmaBrancaDados } from "../types/ArmaBranca";

interface Props {
  armaBrancaEditando: ArmaBranca | null;
  onSalvar: (dados: ArmaBrancaDados) => void | Promise<void>;
  onCancelar: () => void;
}

function ArmaBrancaForm({ armaBrancaEditando, onSalvar, onCancelar }: Props) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [qtdEstoque, setQtdEstoque] = useState("");

  // Preenche o formulário ao clicar em "Editar" e limpa ao cancelar/salvar
  useEffect(() => {
    setNome(armaBrancaEditando?.nome ?? "");
    setPreco(armaBrancaEditando ? String(armaBrancaEditando.preco) : "");
    setQtdEstoque(armaBrancaEditando ? String(armaBrancaEditando.qtdEstoque) : "");
  }, [armaBrancaEditando]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await onSalvar({ nome, preco: Number(preco), qtdEstoque: Number(qtdEstoque) });
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h3>{armaBrancaEditando ? "Editar arma branca" : "Cadastrar arma branca"}</h3>

      <div className="form-group">
        <label htmlFor="nomeArmaBranca">Modelo do Armamento:</label>
        <input id="nomeArmaBranca" required value={nome} onChange={(e) => setNome(e.target.value)} />
      </div>

      <div className="form-group">
        <label htmlFor="precoArmaBranca">Preço de Venda (R$):</label>
        <input id="precoArmaBranca" required type="number" step="0.01" min="0.01" value={preco} onChange={(e) => setPreco(e.target.value)} />
      </div>

      <div className="form-group">
        <label htmlFor="estoqueArmaBranca">Quantidade em Estoque:</label>
        <input id="estoqueArmaBranca" required type="number" min="0" step="1" value={qtdEstoque} onChange={(e) => setQtdEstoque(e.target.value)} />
      </div>

      <div className="form-acoes">
        <button type="submit" className="btn-salvar">{armaBrancaEditando ? "Salvar alterações" : "Registrar no Estoque"}</button>
        {armaBrancaEditando && <button type="button" onClick={onCancelar}>Cancelar edição</button>}
      </div>
    </form>
  );
}

export default ArmaBrancaForm;
