import {
  RouterProvider,
} from "react-router-dom";


import {
  ThemeProvider,
} from "@/context/ThemeContext";


import router from "./router";


function Providers() {

  return (
    <ThemeProvider>

      <RouterProvider router={router} />

    </ThemeProvider>
  );

}


export default Providers;