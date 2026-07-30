import {
  useTheme,
} from "@/context/ThemeContext";
import Card from "../Card/Card";

import styles from "./ThemeToggle.module.css";


function ThemeToggle() {

  const {
    theme,
    toggleTheme,
  } = useTheme();



  return (
    <button
      className={styles.button}
      onClick={toggleTheme}
    >

      {
        theme === "light"
          ? "🌙 Modo oscuro"
          : "☀️ Modo claro"
      }

    </button>
  );
}


export default ThemeToggle;