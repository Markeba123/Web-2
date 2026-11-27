import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthProvider";
import ArmasBrancasPage from "./pages/ArmasBrancasPage";
import ArmasFogoPage from "./pages/ArmasFogoPage";
import HomePage from "./pages/HomePage";
import ItensPedidoPage from "./pages/ItensPedidoPage";
import LoginPage from "./pages/LoginPage";
import PedidosPage from "./pages/PedidosPage";
import PermissoesPage from "./pages/PermissoesPage";
import UsuariosPage from "./pages/UsuariosPage";
import "./App.css";

// App apenas declara as rotas e renderiza as páginas
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/armas-fogo" element={<ArmasFogoPage />} />
            <Route path="/armas-brancas" element={<ArmasBrancasPage />} />
            <Route path="/pedidos" element={<PedidosPage />} />
            <Route path="/itens-pedido" element={<ItensPedidoPage />} />
          </Route>

          <Route element={<ProtectedRoute somenteAdmin />}>
            <Route path="/usuarios" element={<UsuariosPage />} />
            <Route path="/permissoes" element={<PermissoesPage />} />
          </Route>

          <Route path="*" element={<LoginPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
