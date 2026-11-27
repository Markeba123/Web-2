import type { Permissao } from "./Permissao";

export interface Usuario {
  id: number;
  nome: string;
  username: string;
  email: string;
  cpf: string;
  idade: number;
  permissoes: Permissao[];
}

export interface UsuarioDados {
  nome: string;
  username: string;
  email: string;
  senha?: string;
  cpf: string;
  idade: number;
  permissoes: { id: number }[];
}
