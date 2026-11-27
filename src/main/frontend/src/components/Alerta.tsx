interface Props {
  tipo: "erro" | "sucesso";
  mensagem: string;
}

function Alerta({ tipo, mensagem }: Props) {
  if (!mensagem) return null;
  return <div className={tipo === "erro" ? "alerta-erro" : "alerta-sucesso"}>{tipo === "erro" ? "❌" : "✅"} {mensagem}</div>;
}

export default Alerta;
