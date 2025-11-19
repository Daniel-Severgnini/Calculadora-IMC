import React, { useState } from 'react';
import styles from './FormIMC.module.css';

const FormIMC = ({ onCalcularIMC, onLimpar }) => {
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');

  const calcularIMC = (e) => {
    e.preventDefault();
    
    const alturaMetros = altura / 100;
    const calculo = peso / (alturaMetros * alturaMetros);
    const imcCalculado = calculo.toFixed(2);
    
    const classificacao = definirClassificacao(imcCalculado);
    
    onCalcularIMC({
      imc: imcCalculado,
      classificacao: classificacao
    });
  };

  const definirClassificacao = (valorIMC) => {
    const imcNum = parseFloat(valorIMC);
    
    if (imcNum < 18.5) {
      return 'Abaixo do peso';
    } else if (imcNum >= 18.5 && imcNum < 25) {
      return 'Peso normal';
    } else if (imcNum >= 25 && imcNum < 30) {
      return 'Sobrepeso';
    } else if (imcNum >= 30 && imcNum < 35) {
      return 'Obesidade Grau I';
    } else if (imcNum >= 35 && imcNum < 40) {
      return 'Obesidade Grau II';
    } else {
      return 'Obesidade Grau III';
    }
  };

  const limparFormulario = () => {
    setAltura('');
    setPeso('');
    onLimpar();
  };

  return (
    <form onSubmit={calcularIMC} className={styles.form}>
      <div className={styles.inputGroup}>
        <label htmlFor="altura" className={styles.label}>
          Altura (cm):
        </label>
        <input
          type="number"
          id="altura"
          value={altura}
          onChange={(e) => setAltura(e.target.value)}
          placeholder="Ex: 175"
          className={styles.input}
          required
          min="100"
          max="250"
        />
      </div>
      
      <div className={styles.inputGroup}>
        <label htmlFor="peso" className={styles.label}>
          Peso (kg):
        </label>
        <input
          type="number"
          id="peso"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
          placeholder="Ex: 70"
          className={styles.input}
          required
          min="30"
          max="300"
        />
      </div>
      
      <div className={styles.buttonGroup}>
        <button type="submit" className={`${styles.btn} ${styles.btnCalcular}`}>
          Calcular IMC
        </button>
        <button 
          type="button" 
          onClick={limparFormulario} 
          className={`${styles.btn} ${styles.btnLimpar}`}
        >
          Limpar
        </button>
      </div>
    </form>
  );
};

export default FormIMC;