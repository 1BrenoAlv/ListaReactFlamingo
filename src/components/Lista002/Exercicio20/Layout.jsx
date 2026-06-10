import Header from "./Header";
import Main from "./Main";
import Footer from "./Footer";

const Layout = () => {
  return (
    <div className="layout-demo">
      <Header titulo="Meu Site" />
      <Main conteudo="Conteúdo principal" />
      <Footer texto="Rodapé" />
    </div>
  );
};

export default Layout;
