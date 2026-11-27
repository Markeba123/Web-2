import { createContext } from "react";
import type { Sessao } from "../types/Sessao";

export interface AuthContextValue {
  sessao: Sessao | null;
  isAdmin: boolean;
  login: (username: string, senha: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
