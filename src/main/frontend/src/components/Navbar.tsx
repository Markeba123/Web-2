import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Navbar() {
  const { sessao, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function sair() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <div className="navbar-links">
        <NavLink to="/" end>Home</NavLink>
        {isAdmin && <NavLink to="/usuarios">Usuários</NavLink>}
        {isAdmin && <NavLink to="/permissoes">Permissões</NavLink>}
        <NavLink to="/armas-fogo">Armas de Fogo</NavLink>
        <NavLink to="/armas-brancas">Armas Brancas</NavLink>
        <NavLink to="/pedidos">Pedidos</NavLink>
        <NavLink to="/itens-pedido">Itens do Pedido</NavLink>
      </div>
      <div className="navbar-usuario">
        <span>Olá, {sessao?.nome}</span>
        <button onClick={sair}>Sair</button>
      </div>
    </nav>
  );
}

export default Navbar;
