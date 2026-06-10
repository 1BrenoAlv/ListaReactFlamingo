import Comentario from "./Comentario";

const ListaComentarios = () => {
  return (
    <>
      <Comentario autor="Gustavo" mensagem="Muito bom!" />
      <Comentario autor="Jailson" mensagem="Gostei bastante!" />
      <Comentario autor="Breno" mensagem="Top!" />
    </>
  );
};

export default ListaComentarios;