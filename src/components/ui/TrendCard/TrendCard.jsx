import Card from "../Card/Card";

import styles from "./TrendCard.module.css";


function TrendCard({
  title,
  value,
  description,
  positive,
}) {

  return (
    <Card>

      <div className={styles.container}>

        <h3>
          {title}
        </h3>


        <strong
          className={
            positive
              ? styles.positive
              : styles.negative
          }
        >
          {value}
        </strong>


        <p>
          {description}
        </p>


      </div>

    </Card>
  );
}


export default TrendCard;