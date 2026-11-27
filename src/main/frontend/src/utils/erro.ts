import { isAxiosError } from "axios";

/** Extrai uma mensagem amigável de um erro do Axios (o back-end responde {"mensagem": "..."}). */
export function mensagemErro(erro: unknown): string {
  if (isAxiosError<{ mensagem?: string }>(erro)) {
    if (erro.response?.data?.mensagem) return erro.response.data.mensagem;
    if (erro.response?.status === 403) return "Você não tem permissão para esta ação.";
    if (!erro.response) return "Não foi possível conectar ao servidor (o back-end está rodando?).";
  }
  return "Ocorreu um erro inesperado.";
}
