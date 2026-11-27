import { useAuth } from "../context/useAuth";

function HomePage() {
  const { sessao } = useAuth();
  return (
    <section className="welcome-box">
      <h1>Bem-vindo à Markin´s</h1>
      <p>A melhor loja de armas do mundo!</p>
      <p className="dica">Logado como <strong>{sessao?.nome}</strong> ({sessao?.permissoes.join(", ")}).</p>
    </section>
  );
}

export default HomePage;
