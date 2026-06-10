const Aluno = ({ nome, nota }) => {
  return (
    <div>
      <h3>{nome}</h3>
      <p>Nota: {nota}</p>
      <p>{nota >= 6 ? "Aprovado" : "Reprovado"}</p>
    </div>
  );
};

export default Aluno;