import React, { useState } from 'react';
import FormIMC from './components/FormIMC';
import ResultadoIMC from './components/ResultadoIMC';
import TabelaIMC from './components/TabelaIMC';
import './global.css';

function App() {
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState('');

  const handleCalcularIMC = (dados) => {
    setImc(dados.imc);
    setClassificacao(dados.classificacao);
  };

  const handleLimpar = () => {
    setImc(null);
    setClassificacao('');
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="titulo">Calculadora de IMC</h1>
        
        <FormIMC 
          onCalcularIMC={handleCalcularIMC}
          onLimpar={handleLimpar}
        />

        {imc && (
          <ResultadoIMC 
            imc={imc}
            classificacao={classificacao}
          />
        )}

        <TabelaIMC classificacaoAtual={classificacao} />
      </div>
    </div>
  );
}

export default App;