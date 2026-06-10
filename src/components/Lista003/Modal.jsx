const Modal = ({ titulo, conteudo, rodape }) => {
  return (
    <div>
      <h2>{titulo}</h2>
      <p>{conteudo}</p>
      <footer>{rodape}</footer>
    </div>
  );
};

export default Modal;
