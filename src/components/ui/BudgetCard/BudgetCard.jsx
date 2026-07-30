import Card from "../Card/Card";

import styles from "./BudgetCard.module.css";


function BudgetCard({
  category,
  limit,
  spent,
}) {

  const percentage =
    (spent / limit) * 100;


  return (
    <Card>

      <div className={styles.container}>

        <h2>
          {category}
        </h2>


        <p>
          Gastado: €{spent}
        </p>


        <p>
          Límite: €{limit}
        </p>


        <div className={styles.progress}>

          <div
            className={styles.bar}
            style={{
              width: `${Math.min(
                percentage,
                100
              )}%`,
            }}
          />

        </div>

      </div>

    </Card>
  );
}


export default BudgetCard;