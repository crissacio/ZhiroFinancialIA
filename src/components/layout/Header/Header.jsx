import styles from "./Header.module.css";


function Header({
  children,
}) {


  return (

    <header className={styles.header}>


      <div className={styles.menu}>

        {children}

      </div>



      <div>

        <h2>
          Buenos días 👋
        </h2>


        <p>
          Aquí tienes un resumen de tus finanzas.
        </p>


      </div>


    </header>

  );

}


export default Header;