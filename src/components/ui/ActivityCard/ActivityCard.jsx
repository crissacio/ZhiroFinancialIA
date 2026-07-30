import Card from "../Card/Card";

import styles from "./ActivityCard.module.css";

function ActivityCard() {
  return (
    <Card>
      <div className={styles.container}>
        <h2>
          📋 Actividad reciente
        </h2>

        <p>
          🍔 Restaurante
          <span>- $25</span>
        </p>

        <p>
          🚕 Transporte
          <span>- $12</span>
        </p>

        <p>
          💰 Salario
          <span>+ $900</span>
        </p>
      </div>
    </Card>
  );
}

export default ActivityCard;