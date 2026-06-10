import Usuario from "./Usuario";

const ListaUsuarios = () => {
  return (
    <>
      <Usuario nome="João" idade={20} />
      <Usuario nome="Maria" idade={22} />
      <Usuario nome="Pedro" idade={18} />
    </>
  );
};

export default ListaUsuarios;
