import Card from "../Card/Card";

import styles from "./FinancialHealth.module.css";


function FinancialHealth() {

  return (
    <Card>

      <div className={styles.container}>

        <h2>
          Salud financiera
        </h2>


        <div className={styles.score}>
          82
          <span>
            /100
          </span>
        </div>


        <div className={styles.progress}>
          <div className={styles.bar}></div>
        </div>


        <p>
          Buen equilibrio entre ingresos y gastos.
        </p>

      </div>

    </Card>
  );
}


export default FinancialHealth;