const Comentario = ({ autor, mensagem }) => {
  return (
    <div>
      <strong>{autor}</strong>
      <p>{mensagem}</p>
    </div>
  );
};

export default Comentario;