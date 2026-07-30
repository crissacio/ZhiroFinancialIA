import Card from "../Card/Card";

import styles from "./GoalCard.module.css";


function GoalCard({
  name,
  current,
  target,
}) {

  const percentage =
    (current / target) * 100;


  return (
    <Card>

      <div className={styles.container}>

        <h2>
          🎯 {name}
        </h2>


        <div className={styles.progress}>

          <div
            className={styles.bar}
            style={{
              width: `${percentage}%`,
            }}
          />

        </div>


        <p>
          €{current} de €{target}
        </p>


      </div>

    </Card>
  );
}


export default GoalCard;