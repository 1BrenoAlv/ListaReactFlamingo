import Alerta from "./Alerta";
import CardProduto from "./CardProduto";

const Dashboard = () => {
  return (
    <div>
      <h2>Dashboard</h2>

      <CardProduto
        nome="Notebook"
        preco={2500}
        descricao="Notebook para estudos"
      />

      <Alerta tipo="sucesso" mensagem="Sistema funcionando!" />
    </div>
  );
};

export default Dashboard;
