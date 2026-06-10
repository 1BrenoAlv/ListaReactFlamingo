import { useState } from "react";
import Lista001 from "./components/Lista001/Lista001";
import Lista002 from "./components/Lista002/Lista002";
import Lista003 from "./components/Lista003/Lista003";

const listas = [
  { id: "lista001", label: "Lista 001" },
  { id: "lista002", label: "Lista 002" },
  { id: "lista003", label: "Lista 003" },
];

export default function App() {
  const [pagina, setPagina] = useState("lista001");

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <span className="eyebrow">React</span>
          <h1>Listas de Exercícios</h1>
          <p>Componentes organizados por lista, com exemplos padronizados.</p>
        </div>

        <nav className="lista-nav" aria-label="Navegação das listas">
          {listas.map((lista) => (
            <button
              className={pagina === lista.id ? "active" : ""}
              key={lista.id}
              onClick={() => setPagina(lista.id)}
              type="button"
            >
              {lista.label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        {pagina === "lista001" && <Lista001 />}
        {pagina === "lista002" && <Lista002 />}
        {pagina === "lista003" && <Lista003 />}
      </main>
    </div>
  );
}
