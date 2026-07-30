import Card from "../Card/Card";

import styles from "./ProfileCard.module.css";


function ProfileCard() {

  return (
    <Card>

      <div className={styles.container}>

        <div className={styles.avatar}>
          C
        </div>


        <div>

          <h2>
            Usuario ZHIRO
          </h2>


          <p>
            Perfil financiero personal
          </p>

        </div>

      </div>

    </Card>
  );
}


export default ProfileCard;