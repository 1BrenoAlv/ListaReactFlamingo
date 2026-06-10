const ListaFiltrada = ({ lista, criterio }) => {
  const listaFiltrada = lista.filter((item) => item.categoria === criterio);

  return (
    <div>
      {listaFiltrada.map((item, index) => (
        <p key={index}>{item.nome}</p>
      ))}
    </div>
  );
};

export default ListaFiltrada;
