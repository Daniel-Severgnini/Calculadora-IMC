import React from 'react';
import styles from './ResultadoIMC.module.css';

const ResultadoIMC = ({ imc, classificacao }) => {
  return (
    <div className={styles.resultado}>
      <h2 className={styles.titulo}>Resultado</h2>
      <p className={styles.dado}><strong>Seu IMC:</strong> {imc}</p>
      <p className={styles.dado}><strong>Classificação:</strong> {classificacao}</p>
    </div>
  );
};

export default ResultadoIMC;