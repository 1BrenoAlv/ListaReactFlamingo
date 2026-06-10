const CardProduto = ({ nome, preco, descricao }) => {
  return (
    <div>
      <h2>{nome}</h2>
      <p>R$ {preco}</p>
      <p>{descricao}</p>
    </div>
  );
};

export default CardProduto;