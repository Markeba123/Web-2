import { useEffect, useState, type FormEvent } from "react";
import type { Permissao } from "../types/Permissao";
import type { Usuario, UsuarioDados } from "../types/Usuario";
import { mascararCpf } from "../utils/formatar";

interface Props {
  usuarioEditando: Usuario | null;
  permissoesDisponiveis: Permissao[];
  onSalvar: (dados: UsuarioDados) => void | Promise<void>;
  onCancelar: () => void;
}

function UsuarioForm({ usuarioEditando, permissoesDisponiveis, onSalvar, onCancelar }: Props) {
  const [nome, setNome] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [cpf, setCpf] = useState("");
  const [idade, setIdade] = useState("");
  const [permissaoIds, setPermissaoIds] = useState<number[]>([]);

  useEffect(() => {
    setNome(usuarioEditando?.nome ?? "");
    setUsername(usuarioEditando?.username ?? "");
    setEmail(usuarioEditando?.email ?? "");
    setSenha("");
    setCpf(usuarioEditando ? mascararCpf(usuarioEditando.cpf) : "");
    setIdade(usuarioEditando ? String(usuarioEditando.idade) : "");
    setPermissaoIds(usuarioEditando?.permissoes.map((p) => p.id) ?? []);
  }, [usuarioEditando]);

  function alternarPermissao(id: number) {
    setPermissaoIds((atuais) => (atuais.includes(id) ? atuais.filter((x) => x !== id) : [...atuais, id]));
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await onSalvar({
      nome: nome.trim(),
      username: username.trim(),
      email: email.trim(),
      cpf,
      idade: Number(idade),
      permissoes: permissaoIds.map((id) => ({ id })),
      ...(senha ? { senha } : {}),
    });
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h3>{usuarioEditando ? "Editar Usuário" : "Cadastro de Usuário"}</h3>

      <div className="form-group">
        <label htmlFor="nomeUsuario">Nome Completo:</label>
        <input id="nomeUsuario" required value={nome} onChange={(e) => setNome(e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor="username">Username:</label>
        <input id="username" required autoComplete="off" value={username} onChange={(e) => setUsername(e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor="email">E-mail:</label>
        <input id="email" required type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor="senha">{usuarioEditando ? "Nova senha (opcional):" : "Senha:"}</label>
        <input id="senha" type="password" autoComplete="new-password" minLength={6} required={!usuarioEditando} value={senha} onChange={(e) => setSenha(e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor="cpf">CPF:</label>
        <input id="cpf" required placeholder="000.000.000-00" maxLength={14} value={cpf} onChange={(e) => setCpf(mascararCpf(e.target.value))} />
      </div>
      <div className="form-group">
        <label htmlFor="idade">Idade (mínimo 18):</label>
        <input id="idade" required type="number" min="18" step="1" value={idade} onChange={(e) => setIdade(e.target.value)} />
      </div>

      <div className="form-group">
        <label>Permissões:</label>
        <div className="checks">
          {permissoesDisponiveis.map((p) => (
            <label key={p.id} className="check">
              <input type="checkbox" checked={permissaoIds.includes(p.id)} onChange={() => alternarPermissao(p.id)} />
              {p.nome}
            </label>
          ))}
        </div>
      </div>

      <div className="form-acoes">
        <button type="submit" className="btn-salvar">{usuarioEditando ? "Salvar alterações" : "Salvar Cadastro"}</button>
        {usuarioEditando && <button type="button" onClick={onCancelar}>Cancelar edição</button>}
      </div>
    </form>
  );
}

export default UsuarioForm;
