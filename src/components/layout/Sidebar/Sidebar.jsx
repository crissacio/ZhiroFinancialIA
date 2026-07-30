import {
  NavLink,
} from "react-router-dom";


import styles from "./Sidebar.module.css";


function Sidebar({
  open,
}) {


  const linkClass = ({
    isActive,
  }) =>
    isActive
      ? styles.active
      : "";



  return (

    <aside
      className={`${styles.sidebar} ${
        open ? styles.open : ""
      }`}
    >


      <div className={styles.logo}>
        ZHIRO
      </div>



      <nav className={styles.navigation}>


        <NavLink
          to="/dashboard"
          className={linkClass}
        >
          Dashboard
        </NavLink>



        <NavLink
          to="/transactions"
          className={linkClass}
        >
          Transacciones
        </NavLink>



        <NavLink
          to="/analytics"
          className={linkClass}
        >
          Estadísticas
        </NavLink>



        <NavLink
          to="/goals"
          className={linkClass}
        >
          Metas
        </NavLink>



        <NavLink
          to="/budget"
          className={linkClass}
        >
          Presupuesto
        </NavLink>



        <NavLink
          to="/assistant"
          className={linkClass}
        >
          Asistente IA
        </NavLink>



        <NavLink
          to="/settings"
          className={linkClass}
        >
          Configuración
        </NavLink>


      </nav>


    </aside>

  );

}


export default Sidebar;