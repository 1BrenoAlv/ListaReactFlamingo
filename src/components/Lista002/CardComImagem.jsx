const CardComImagem = ({ imagem, titulo, texto }) => {
  return (
    <div>
      <img src={imagem} alt={titulo} width="150" />
      <h2>{titulo}</h2>
      <p>{texto}</p>
    </div>
  );
};

export default CardComImagem;