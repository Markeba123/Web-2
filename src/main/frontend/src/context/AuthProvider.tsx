import { useState, type ReactNode } from "react";
import api from "../services/api";
import type { Sessao } from "../types/Sessao";
import { AuthContext } from "./AuthContext";

function lerSessaoSalva(): Sessao | null {
  try {
    const bruto = localStorage.getItem("sessao");
    return bruto ? (JSON.parse(bruto) as Sessao) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [sessao, setSessao] = useState<Sessao | null>(lerSessaoSalva);

  async function login(username: string, senha: string) {
    const resposta = await api.post<Sessao>("/auth/login", { username, senha });
    localStorage.setItem("token", resposta.data.token);
    localStorage.setItem("sessao", JSON.stringify(resposta.data));
    setSessao(resposta.data);
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("sessao");
    setSessao(null);
  }

  const isAdmin = sessao?.permissoes.includes("ADMIN") ?? false;

  return <AuthContext.Provider value={{ sessao, isAdmin, login, logout }}>{children}</AuthContext.Provider>;
}
