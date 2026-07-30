import Card from "../Card/Card";

import styles from "./SavingsCard.module.css";


function SavingsCard({
  current,
  goal,
  percentage,
}) {

return (

<Card>

<div className={styles.container}>


<h2>
Ahorro mensual
</h2>


<strong>
{current}
</strong>


<p>
Meta: {goal}
</p>


<div className={styles.bar}>

<div
style={{
width:`${percentage}%`,
}}
/>

</div>


</div>

</Card>

);

}


export default SavingsCard;