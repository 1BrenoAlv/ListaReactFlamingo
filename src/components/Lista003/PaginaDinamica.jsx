const PaginaDinamica = ({ titulo, subtitulo, conteudo }) => {
  return (
    <div>
      <h1>{titulo}</h1>
      <h2>{subtitulo}</h2>
      <p>{conteudo}</p>
    </div>
  );
};

export default PaginaDinamica;
