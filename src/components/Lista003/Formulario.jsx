const Formulario = ({ titulo, campos }) => {
  return (
    <form>
      <h2>{titulo}</h2>

      {campos.map((campo, index) => (
        <div key={index}>
          <label>{campo.label}</label>
          <input type={campo.tipo} placeholder={campo.placeholder} />
        </div>
      ))}
    </form>
  );
};

export default Formulario;
