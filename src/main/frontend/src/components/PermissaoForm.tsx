import { useEffect, useState, type FormEvent } from "react";
import type { Permissao, PermissaoDados } from "../types/Permissao";
import { ehProtegida } from "../utils/permissoes";

interface Props {
  permissaoEditando: Permissao | null;
  onSalvar: (dados: PermissaoDados) => void | Promise<void>;
  onCancelar: () => void;
}

function PermissaoForm({ permissaoEditando, onSalvar, onCancelar }: Props) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");

  useEffect(() => {
    setNome(permissaoEditando?.nome ?? "");
    setDescricao(permissaoEditando?.descricao ?? "");
  }, [permissaoEditando]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await onSalvar({ nome, descricao });
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h3>{permissaoEditando ? "Editar Permissão" : "Cadastrar Permissão"}</h3>
      <div className="form-group">
        <label htmlFor="nomePermissao">Nome (ex.: ADMIN):</label>
        <input
          id="nomePermissao"
          required
          disabled={!!permissaoEditando && ehProtegida(permissaoEditando.nome)}
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="descPermissao">Descrição:</label>
        <input id="descPermissao" required value={descricao} onChange={(e) => setDescricao(e.target.value)} />
      </div>
      <div className="form-acoes">
        <button type="submit" className="btn-salvar">{permissaoEditando ? "Salvar alterações" : "Cadastrar"}</button>
        {permissaoEditando && <button type="button" onClick={onCancelar}>Cancelar edição</button>}
      </div>
    </form>
  );
}

export default PermissaoForm;
