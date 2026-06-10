const Post = ({ titulo, autor, conteudo }) => {
  return (
    <div>
      <h2>{titulo}</h2>
      <h4>{autor}</h4>
      <p>{conteudo}</p>
    </div>
  );
};

export default Post;