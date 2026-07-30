import Card from "../Card/Card";

import styles from "./RecentActivity.module.css";


function RecentActivity({
  activity,
}) {


return (

<Card>

<h2>
Actividad reciente
</h2>


<div className={styles.list}>


{
activity.map((item)=>(

<div
key={item.name}
className={styles.item}
>


<span>
{item.name}
</span>


<strong
className={
item.type === "income"
? styles.income
: styles.expense
}
>
{item.amount}
</strong>


</div>

))
}


</div>

</Card>

);

}


export default RecentActivity;