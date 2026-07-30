import Card from "../Card/Card";

import styles from "./ProgressCard.module.css";

function ProgressCard({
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
          🎯 Meta de ahorro
        </h2>


        <p>
          {name}
        </p>


        <div className={styles.progress}>
          <div
            className={styles.bar}
            style={{
              width: `${percentage}%`,
            }}
          />
        </div>


        <span>
          €{current} de €{target}
        </span>


      </div>

    </Card>
  );
}

export default ProgressCard;