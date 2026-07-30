import Card from "../Card/Card";

import styles from "./CategoryBreakdown.module.css";


function CategoryBreakdown({
  categories,
}) {

  return (
    <Card>

      <h2>
        Categorías de gasto
      </h2>


      <div className={styles.container}>

        {
          categories.map((category) => (

            <div
              key={category.name}
              className={styles.item}
            >

              <div className={styles.header}>

                <span>
                  {category.name}
                </span>

                <span>
                  {category.amount}
                </span>

              </div>


              <div className={styles.bar}>

                <div
                  style={{
                    width:
                      `${category.percentage}%`,
                  }}
                />

              </div>


            </div>

          ))
        }

      </div>


    </Card>
  );
}


export default CategoryBreakdown;