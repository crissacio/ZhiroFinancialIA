import Card from "../Card/Card";

import styles from "./StatCard.module.css";

function StatCard({ title, value }) {
  return (
    <Card>
      <div className={styles.statCard}>
        <span className={styles.title}>
          {title}
        </span>

        <strong className={styles.value}>
          {value}
        </strong>
      </div>
    </Card>
  );
}

export default StatCard;    