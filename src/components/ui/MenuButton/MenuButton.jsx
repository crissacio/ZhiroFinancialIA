import styles from "./MenuButton.module.css";


function MenuButton({
  onClick,
}) {

  return (

    <button
      className={styles.button}
      onClick={onClick}
    >

      ☰

    </button>

  );

}


export default MenuButton;