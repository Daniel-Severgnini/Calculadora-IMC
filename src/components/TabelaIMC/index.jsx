import React from 'react';
import styles from './TabelaIMC.module.css';

const TabelaIMC = ({ classificacaoAtual }) => {
  const classificacoes = [
    { imc: 'Abaixo de 18,5', classificacao: 'Abaixo do peso' },
    { imc: '18,5 - 24,9', classificacao: 'Peso normal' },
    { imc: '25 - 29,9', classificacao: 'Sobrepeso' },
    { imc: '30 - 34,9', classificacao: 'Obesidade Grau I' },
    { imc: '35 - 39,9', classificacao: 'Obesidade Grau II' },
    { imc: 'Acima de 40', classificacao: 'Obesidade Grau III' }
  ];

  return (
    <div className={styles.tabelaContainer}>
      <h3 className={styles.titulo}>Tabela de Classificação do IMC</h3>
      <table className={styles.tabela}>
        <thead>
          <tr>
            <th className={styles.cabecalho}>IMC</th>
            <th className={styles.cabecalho}>Classificação</th>
          </tr>
        </thead>
        <tbody>
          {classificacoes.map((item, index) => (
            <tr 
              key={index}
              className={`${styles.linha} ${
                classificacaoAtual === item.classificacao ? styles.destaque : ''
              }`}
            >
              <td className={styles.celula}>{item.imc}</td>
              <td className={styles.celula}>{item.classificacao}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TabelaIMC;