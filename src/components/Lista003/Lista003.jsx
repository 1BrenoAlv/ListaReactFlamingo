import Alerta from "./Alerta";
import BotaoCustomizado from "./BotaoCustomizado";
import Card from "./Card";
import Dashboard from "./Dashboard";
import Formulario from "./Formulario";
import ListaFiltrada from "./ListaFiltrada";
import ListaProdutos from "./ListaProdutos";
import Modal from "./Modal";
import PaginaDinamica from "./PaginaDinamica";
import TabelaGenerica from "./TabelaGenerica";

const Lista003 = () => {
  const produtos = [
    { nome: "Mouse", preco: 50, descricao: "Mouse simples" },
    { nome: "Teclado", preco: 100, descricao: "Teclado mecânico" },
  ];

  const colunas = ["nome", "idade"];

  const dados = [
    { nome: "João", idade: 20 },
    { nome: "Maria", idade: 22 },
  ];

  const campos = [
    { label: "Nome", tipo: "text", placeholder: "Digite seu nome" },
    { label: "Email", tipo: "email", placeholder: "Digite seu email" },
  ];

  const lista = [
    { nome: "Maçã", categoria: "fruta" },
    { nome: "Banana", categoria: "fruta" },
    { nome: "Cenoura", categoria: "legume" },
  ];

  return (
    <section className="lista-page">
      <div className="lista-heading">
        <span className="eyebrow">Exercícios 21 ao 30</span>
        <h2>Lista 003</h2>
        <p>Componentes reutilizáveis com children, coleções, formulários e estados visuais.</p>
      </div>

      <div className="exercise-grid">
        <article className="exercise-card">
          <span className="exercise-number">Exercício 21</span>
          <Card>
            <h3>Card com children</h3>
            <p>Esse conteúdo está dentro do componente Card.</p>
          </Card>
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 22</span>
          <ListaProdutos produtos={produtos} />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 23</span>
          <BotaoCustomizado texto="Clique aqui" cor="#2563eb" tamanho="20px" />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 24</span>
          <Alerta tipo="sucesso" mensagem="Operação realizada com sucesso!" />
          <Alerta tipo="erro" mensagem="Algo deu errado!" />
          <Alerta tipo="aviso" mensagem="Atenção!" />
        </article>

        <article className="exercise-card wide">
          <span className="exercise-number">Exercício 25</span>
          <TabelaGenerica colunas={colunas} dados={dados} />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 26</span>
          <Modal
            titulo="Meu Modal"
            conteudo="Esse é o conteúdo do modal"
            rodape="Esse é o rodapé"
          />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 27</span>
          <Dashboard />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 28</span>
          <Formulario titulo="Formulário de Cadastro" campos={campos} />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 29</span>
          <ListaFiltrada lista={lista} criterio="fruta" />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 30</span>
          <PaginaDinamica
            titulo="Página Dinâmica"
            subtitulo="Criada com props"
            conteudo="Essa página foi montada usando dados recebidos via props."
          />
        </article>
      </div>
    </section>
  );
};

export default Lista003;
