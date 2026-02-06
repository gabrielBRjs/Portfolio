import { useState } from "react";
import '../App.css';

function About() {
  const [ativo, setAtivo] = useState(false);
  
  return (
    <section id="about" className="about">
      <h2>Sobre mim</h2>
      <p>
        Sou estudante de desenvolvimento front-end e estou focado em aprender
        boas práticas, organização de código e experiência do usuário.
      </p>

    {/* Se 'ativo' for true, adiciona a classe 'botao-inicio-animado'. Se não, fica só 'botao-animado' */}
      <div className={`botao-inicio ${ativo ? 'botao-inicio-animado' : ''}`}></div>
      <button onClick={() => setAtivo(!ativo)}>
        {ativo ? 'Fechar' : 'Abrir'} </button>
    </section>
  );
}

export default About;
