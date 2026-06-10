const Perfil = ({ nome, email, foto }) => {
  return (
    <div>
      <img src={foto} alt={nome} width="100" />
      <h2>{nome}</h2>
      <p>{email}</p>
    </div>
  );
};

export default Perfil;