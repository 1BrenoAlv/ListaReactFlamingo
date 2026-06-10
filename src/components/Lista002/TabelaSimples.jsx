const TabelaSimples = ({ dados }) => {
  return (
    <table border="1">
      <tbody>
        {dados.map((item, index) => (
          <tr key={index}>
            <td>{item.nome}</td>
            <td>{item.idade}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TabelaSimples;