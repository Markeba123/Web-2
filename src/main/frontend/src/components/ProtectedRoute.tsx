import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import Navbar from "./Navbar";

interface Props {
  somenteAdmin?: boolean;
}

/** Rota protegida: sem login vai para /login; páginas administrativas exigem ADMIN. */
function ProtectedRoute({ somenteAdmin = false }: Props) {
  const { sessao, isAdmin } = useAuth();

  if (!sessao) return <Navigate to="/login" replace />;
  if (somenteAdmin && !isAdmin) return <Navigate to="/" replace />;

  return (
    <>
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}

export default ProtectedRoute;
