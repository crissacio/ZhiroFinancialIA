import Card from "../Card/Card";

import styles from "./AIInsightCard.module.css";


function AIInsightCard({
  title,
  message,
  impact,
}) {

  return (
    <Card>

      <div className={styles.container}>

        <div className={styles.header}>

          <span>
            🤖
          </span>

          <h2>
            {title}
          </h2>

        </div>


        <p>
          {message}
        </p>


        <div className={styles.impact}>

          <strong>
            Impacto estimado
          </strong>


          <span>
            {impact}
          </span>

        </div>


      </div>

    </Card>
  );
}


export default AIInsightCard;