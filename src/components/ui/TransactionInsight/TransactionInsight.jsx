import Card from "../Card/Card";

import styles from "./TransactionInsight.module.css";


function TransactionInsight() {

  return (
    <Card>

      <div className={styles.container}>

        <h2>
          🤖 Análisis ZHIRO
        </h2>


        <p>
          Detectamos que tus gastos recurrentes
          representan una parte importante de tu presupuesto.
        </p>


        <span>
          Consejo:
          revisa tus suscripciones mensuales.
        </span>

      </div>

    </Card>
  );
}


export default TransactionInsight;