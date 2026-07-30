import Card from "../Card/Card";

import styles from "./AISettingsCard.module.css";


function AISettingsCard() {

  return (
    <Card>

      <div className={styles.container}>

        <h2>
          🤖 Inteligencia ZHIRO
        </h2>


        <p>
          Configura cómo quieres recibir
          recomendaciones financieras.
        </p>


        <label>

          <input
            type="checkbox"
            defaultChecked
          />

          Activar análisis automático

        </label>


      </div>

    </Card>
  );
}


export default AISettingsCard;