import Card from "../Card/Card";

import styles from "./PreferenceCard.module.css";


function PreferenceCard() {

  return (
    <Card>

      <div className={styles.container}>

        <h2>
          Preferencias
        </h2>


        <label>
          Moneda principal
        </label>


        <select>

          <option>
            Euro (€)
          </option>

          <option>
            Dólar ($)
          </option>

          <option>
            Peso argentino ($)
          </option>

        </select>


      </div>

    </Card>
  );
}


export default PreferenceCard;