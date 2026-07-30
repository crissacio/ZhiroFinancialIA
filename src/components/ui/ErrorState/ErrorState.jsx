import Card from "../Card/Card";

import styles from "./ErrorState.module.css";


function ErrorState({
  message,
}) {


return (

<Card>

<div className={styles.container}>


<div className={styles.icon}>
⚠️
</div>


<h2>
Algo salió mal
</h2>


<p>
{message}
</p>


</div>

</Card>

);


}


export default ErrorState;