/** Permissões do sistema: não podem ser excluídas nem renomeadas (o back-end também bloqueia). */
export const PERMISSOES_PROTEGIDAS = ["ADMIN", "CLIENTE"];

export function ehProtegida(nome: string): boolean {
  return PERMISSOES_PROTEGIDAS.includes(nome);
}
