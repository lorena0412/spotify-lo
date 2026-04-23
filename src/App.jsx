import { useState } from 'react'
import "./App.css";

function App() {
  return (
    <div className="container">

      <div className="imagem"></div>

      <div className="right">
        <div className="box">
          <h1>Fazer login</h1>

          <div className="texto">
            <input type="text" placeholder="Digite seu login..." />
          </div>

          <div className="texto">
            <input type="password" placeholder="Digite sua senha..." />
          </div>

          <button>Entrar</button>

          <a href="#" className="esquecer">
            Esqueci meu login ou senha
          </a>
        </div>
      </div>

    </div>
  );
}

export default App;