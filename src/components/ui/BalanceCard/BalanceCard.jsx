import Card from "../Card/Card";

import styles from "./BalanceCard.module.css";


function BalanceCard({
  balance,
  change,
}) {

  return (

    <Card>

      <div className={styles.container}>

        <p>
          Balance actual
        </p>


        <h2>
          {balance}
        </h2>


        <span>
          ↑ {change} este mes
        </span>

      </div>

    </Card>

  );
}


export default BalanceCard;