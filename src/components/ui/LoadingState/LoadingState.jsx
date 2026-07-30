import Card from "../Card/Card";

import styles from "./LoadingState.module.css";


function LoadingState() {


return (

<Card>

<div className={styles.container}>

<div className={styles.loader}></div>


<p>
Cargando información financiera...
</p>


</div>

</Card>

);


}


export default LoadingState;