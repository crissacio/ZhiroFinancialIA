import Card from "../Card/Card";

import styles from "./AlertCard.module.css";


function AlertCard() {

  return (
    <Card>

      <div className={styles.container}>

        <h2>
          ⚠️ Atención
        </h2>


        <p>
          Tus gastos de ocio aumentaron
          un 20% este mes.
        </p>

      </div>

    </Card>
  );
}


export default AlertCard;