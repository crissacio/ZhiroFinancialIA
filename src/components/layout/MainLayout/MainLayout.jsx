import {
  useState,
} from "react";


import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";

import MenuButton from "@/components/ui/MenuButton/MenuButton";

import styles from "./MainLayout.module.css";


function MainLayout({
  children,
}) {


  const [
    menuOpen,
    setMenuOpen,
  ] = useState(false);



  return (

    <div className={styles.layout}>


      <Sidebar
        open={menuOpen}
      />



      <div className={styles.content}>


        <Header>

          <MenuButton
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
          />

        </Header>



        <main className={`${styles.main} page-transition`}>

          {children}

        </main>


      </div>


    </div>

  );

}


export default MainLayout;