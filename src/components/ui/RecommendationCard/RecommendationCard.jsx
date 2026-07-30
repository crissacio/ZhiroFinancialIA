import Card from "../Card/Card";

import styles from "./RecommendationCard.module.css";


function RecommendationCard({
  recommendations,
}) {

  return (
    <Card>

      <h2>
        Recomendaciones IA
      </h2>


      <div className={styles.list}>

        {
          recommendations.map(
            (item) => (

            <p key={item}>
              🤖 {item}
            </p>

          ))
        }

      </div>


    </Card>
  );
}


export default RecommendationCard;