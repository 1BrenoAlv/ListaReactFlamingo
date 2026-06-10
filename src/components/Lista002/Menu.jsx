const Menu = ({ itens }) => {
  return (
    <nav>
      {itens.map((item, index) => (
        <a key={index} href={item.link}>
          {item.nome}
        </a>
      ))}
    </nav>
  );
};

export default Menu;