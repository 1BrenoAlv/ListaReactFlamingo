const Alerta = ({ tipo, mensagem }) => {
  let cor = "gray";

  if (tipo === "sucesso") {
    cor = "green";
  } else if (tipo === "erro") {
    cor = "red";
  } else if (tipo === "aviso") {
    cor = "orange";
  }

  return <p style={{ color: cor }}>{mensagem}</p>;
};

export default Alerta;
