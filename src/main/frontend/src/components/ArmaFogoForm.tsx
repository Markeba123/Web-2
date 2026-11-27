import { useEffect, useState, type FormEvent } from "react";
import type { ArmaFogo, ArmaFogoDados } from "../types/ArmaFogo";

interface Props {
  armaFogoEditando: ArmaFogo | null;
  onSalvar: (dados: ArmaFogoDados) => void | Promise<void>;
  onCancelar: () => void;
}

function ArmaFogoForm({ armaFogoEditando, onSalvar, onCancelar }: Props) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [qtdEstoque, setQtdEstoque] = useState("");

  // Preenche o formulário ao clicar em "Editar" e limpa ao cancelar/salvar
  useEffect(() => {
    setNome(armaFogoEditando?.nome ?? "");
    setPreco(armaFogoEditando ? String(armaFogoEditando.preco) : "");
    setQtdEstoque(armaFogoEditando ? String(armaFogoEditando.qtdEstoque) : "");
  }, [armaFogoEditando]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await onSalvar({ nome, preco: Number(preco), qtdEstoque: Number(qtdEstoque) });
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h3>{armaFogoEditando ? "Editar arma de fogo" : "Cadastrar arma de fogo"}</h3>

      <div className="form-group">
        <label htmlFor="nomeArmaFogo">Modelo do Armamento:</label>
        <input id="nomeArmaFogo" required value={nome} onChange={(e) => setNome(e.target.value)} />
      </div>

      <div className="form-group">
        <label htmlFor="precoArmaFogo">Preço de Venda (R$):</label>
        <input id="precoArmaFogo" required type="number" step="0.01" min="0.01" value={preco} onChange={(e) => setPreco(e.target.value)} />
      </div>

      <div className="form-group">
        <label htmlFor="estoqueArmaFogo">Quantidade em Estoque:</label>
        <input id="estoqueArmaFogo" required type="number" min="0" step="1" value={qtdEstoque} onChange={(e) => setQtdEstoque(e.target.value)} />
      </div>

      <div className="form-acoes">
        <button type="submit" className="btn-salvar">{armaFogoEditando ? "Salvar alterações" : "Registrar no Estoque"}</button>
        {armaFogoEditando && <button type="button" onClick={onCancelar}>Cancelar edição</button>}
      </div>
    </form>
  );
}

export default ArmaFogoForm;
