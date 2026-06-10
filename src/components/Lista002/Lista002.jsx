import Perfil from "./Perfil";
import CardProduto from "./CardProduto";
import ListaUsuarios from "./Exercicio13/ListaUsuarios";
import Post from "./Post";
import ListaComentarios from "./Exercicio15/ListaComentarios";
import CardComImagem from "./CardComImagem";
import TabelaSimples from "./TabelaSimples";
import Aluno from "./Aluno";
import Menu from "./Menu";
import Layout from "./Exercicio20/Layout";

const Lista002 = () => {
  const dados = [
    { nome: "João", idade: 20 },
    { nome: "Maria", idade: 22 },
    { nome: "Pedro", idade: 19 },
  ];

  const itensMenu = [
    { nome: "Home", link: "#" },
    { nome: "Sobre", link: "#" },
    { nome: "Contato", link: "#" },
  ];

  return (
    <section className="lista-page">
      <div className="lista-heading">
        <span className="eyebrow">Exercícios 11 ao 20</span>
        <h2>Lista 002</h2>
        <p>Componentes com listas, cards, tabelas e composição de layout.</p>
      </div>

      <div className="exercise-grid">
        <article className="exercise-card">
          <span className="exercise-number">Exercício 11</span>
          <Perfil
            nome="Breno Alves"
            email="breno@email.com"
            foto="https://media.licdn.com/dms/image/v2/D4D03AQHvHiDTv3xkEA/profile-displayphoto-shrink_800_800/B4DZXu2VD6HIAc-/0/1743468975445?e=1782345600&v=beta&t=MehEXqX-FWy3v-aJjghs2DQi-Hs6wV4TupGosKbGV1Y"
          />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 12</span>
          <CardProduto
            nome="Mouse Gamer"
            preco={99.9}
            descricao="Mouse com LED RGB"
          />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 13</span>
          <ListaUsuarios />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 14</span>
          <Post
            titulo="Meu primeiro post"
            autor="Breno"
            conteudo="Esse é o conteúdo do post."
          />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 15</span>
          <ListaComentarios />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 16</span>
          <CardComImagem
            imagem="https://avatars.githubusercontent.com/u/85910379?v=4"
            titulo="Imagem Exemplo"
            texto="Esse é um card com imagem."
          />
        </article>

        <article className="exercise-card wide">
          <span className="exercise-number">Exercício 17</span>
          <TabelaSimples dados={dados} />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 18</span>
          <Aluno nome="Lucas" nota={8} />
          <Aluno nome="Carlos" nota={4} />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 19</span>
          <Menu itens={itensMenu} />
        </article>

        <article className="exercise-card wide">
          <span className="exercise-number">Exercício 20</span>
          <Layout />
        </article>
      </div>
    </section>
  );
};

export default Lista002;
