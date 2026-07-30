import styles from "./AppLoader.module.css";


function AppLoader(){

return (

<div className={styles.container}>

<div className={styles.logo}>
ZHIRO
</div>


<div className={styles.loader}></div>


</div>

);

}


export default AppLoader;