import Card from "../Card/Card";

import styles from "./InsightCard.module.css";

function InsightCard() {
  return (
    <Card>
      <div className={styles.container}>
        <h2>
          🤖 Insight financiero
        </h2>

        <p>
          Tus gastos en comida aumentaron un 15%
          respecto al mes pasado.
        </p>

        <span>
          ZHIRO IA detectó una tendencia.
        </span>
      </div>
    </Card>
  );
}

export default InsightCard;