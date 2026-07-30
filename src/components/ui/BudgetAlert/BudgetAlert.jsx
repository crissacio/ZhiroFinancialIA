import Card from "../Card/Card";

import styles from "./BudgetAlert.module.css";


function BudgetAlert() {

  return (
    <Card>

      <div className={styles.container}>

        <h2>
          ⚠️ Alerta de presupuesto
        </h2>


        <p>
          El gasto en ocio superó
          el límite mensual.
        </p>

      </div>

    </Card>
  );
}


export default BudgetAlert;