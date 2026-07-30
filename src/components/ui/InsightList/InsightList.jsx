import Card from "../Card/Card";

import styles from "./InsightList.module.css";


function InsightList({
  insights,
}) {

  return (
    <Card>

      <h2>
        Insights IA
      </h2>


      <div className={styles.container}>

        {
          insights.map((item) => (

            <p key={item}>
              🧠 {item}
            </p>

          ))
        }

      </div>


    </Card>
  );
}


export default InsightList;