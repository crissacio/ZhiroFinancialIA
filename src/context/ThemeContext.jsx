import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";


const ThemeContext = createContext();


export function ThemeProvider({
  children,
}) {

  const [theme, setTheme] = useState(
    localStorage.getItem("zhyro-theme") || "light"
  );


  useEffect(() => {

    document.documentElement.dataset.theme = theme;


    localStorage.setItem(
      "zhyro-theme",
      theme
    );


  }, [theme]);



  function toggleTheme() {

    setTheme(
      theme === "light"
        ? "dark"
        : "light"
    );

  }


  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
      }}
    >

      {children}

    </ThemeContext.Provider>
  );
}



export function useTheme() {

  return useContext(ThemeContext);

}