import Card from "../Card/Card";

import styles from "./HealthScore.module.css";


function HealthScore({
  score,
}) {

  return (
    <Card>

      <div className={styles.container}>

        <h2>
          Salud financiera
        </h2>


        <div className={styles.score}>
          {score}/100
        </div>


        <div className={styles.bar}>

          <div
            className={styles.progress}
            style={{
              width: `${score}%`,
            }}
          />

        </div>


      </div>

    </Card>
  );
}


export default HealthScore;