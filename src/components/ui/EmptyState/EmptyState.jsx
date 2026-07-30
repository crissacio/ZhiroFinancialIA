import Card from "../Card/Card";

import styles from "./EmptyState.module.css";


function EmptyState({
  title,
  description,
  action,
}) {


  return (

    <Card>

      <div className={styles.container}>


        <div className={styles.icon}>
          📂
        </div>


        <h2>
          {title}
        </h2>


        <p>
          {description}
        </p>


        {
          action && (

            <button>
              {action}
            </button>

          )
        }


      </div>

    </Card>

  );

}


export default EmptyState;