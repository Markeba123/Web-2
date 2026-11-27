import { useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Alerta from "../components/Alerta";
import { useAuth } from "../context/useAuth";
import { mensagemErro } from "../utils/erro";

function LoginPage() {
  const { sessao, login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  if (sessao) return <Navigate to="/" replace />;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    try {
      await login(username.trim(), senha);
      navigate("/");
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  return (
    <main className="login-wrapper">
      <form className="form-card login-card" onSubmit={handleSubmit}>
        <h1>Markin´s</h1>
        <p className="dica">A melhor loja de armas do mundo!</p>
        <Alerta tipo="erro" mensagem={erro} />
        <div className="form-group">
          <label htmlFor="loginUsername">Username:</label>
          <input id="loginUsername" required autoFocus autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        <div className="form-group">
          <label htmlFor="loginSenha">Senha:</label>
          <input id="loginSenha" required type="password" autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)} />
        </div>
        <button type="submit" className="btn-salvar">Entrar</button>
      </form>
    </main>
  );
}

export default LoginPage;
