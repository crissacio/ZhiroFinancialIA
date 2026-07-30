import Card from "../Card/Card";

import styles from "./FinancialStatusCard.module.css";


function FinancialStatusCard({
  level,
  description,
}) {

  return (
    <Card>

      <div className={styles.container}>

        <h2>
          Estado financiero
        </h2>


        <span>
          {level}
        </span>


        <p>
          {description}
        </p>


      </div>

    </Card>
  );
}


export default FinancialStatusCard;