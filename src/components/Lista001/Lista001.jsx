import Botao from "./Botao";
import CardSimples from "./CardSimples";
import Imagem from "./Imagem";
import Paragrafo from "./Paragrafo";
import Produto from "./Produto";
import Rodape from "./Rodape";
import Saudacao from "./Saudacao";
import Status from "./Status";
import Titulo from "./Titulo";
import Usuario from "./Usuario";

function Lista001() {
  return (
    <section className="lista-page">
      <div className="lista-heading">
        <span className="eyebrow">Exercícios 1 ao 10</span>
        <h2>Lista 001</h2>
        <p>Primeiros componentes com props e elementos básicos.</p>
      </div>

      <div className="exercise-grid">
        <article className="exercise-card">
          <span className="exercise-number">Exercício 01</span>
          <Titulo texto="Meu primeiro título" />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 02</span>
          <Paragrafo conteudo="Esse parágrafo foi renderizado por um componente." />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 03</span>
          <br />
          <Botao label="Clique aqui" />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 04</span>
          <Imagem
            src="https://avatars.githubusercontent.com/u/85910379?v=4"
            alt="Avatar de exemplo"
          />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 05</span>
          <Saudacao nome="Breno" />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 06</span>
          <Usuario nome="Breno Alves" idade={20} />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 07</span>
          <Produto nome="Teclado mecânico" preco={150} />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 08</span>
          <CardSimples
            titulo="Card simples"
            descricao="Um card reutilizável com título e descrição."
          />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 09</span>
          <Status mensagem="Componente funcionando" />
        </article>

        <article className="exercise-card">
          <span className="exercise-number">Exercício 10</span>
          <Rodape ano={2026} />
        </article>
      </div>
    </section>
  );
}

export default Lista001;
