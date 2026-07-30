import Card from "../Card/Card";

import styles from "./AIRecommendation.module.css";


function AIRecommendation({
 title,
 message,
 impact,
}) {


return (

<Card>

<div className={styles.container}>


<h2>
🤖 {title}
</h2>


<p>
{message}
</p>


<strong>
{impact}
</strong>


</div>

</Card>

);

}


export default AIRecommendation;