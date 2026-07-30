import { createBrowserRouter } from "react-router-dom";

import App from "./App";

import Dashboard from "./views/Dashboard";
import Transactions from "./views/Transactions";
import Analytics from "./views/Analytics";
import Goals from "./views/Goals";
import Budget from "./views/Budget";
import Settings from "./views/Settings";
import Assistant from "./views/Assistant";
import NotFound from "./views/NotFound";


const router = createBrowserRouter([

  {
    path: "/",

    element: <App />,

    children: [

      {
        path: "dashboard",
        element: <Dashboard />,
      },


      {
        path: "transactions",
        element: <Transactions />,
      },


      {
        path: "analytics",
        element: <Analytics />,
      },


      {
        path: "goals",
        element: <Goals />,
      },


      {
        path: "budget",
        element: <Budget />,
      },


      {
        path: "assistant",
        element: <Assistant />,
      },


      {
        path: "settings",
        element: <Settings />,
      },


      {
        path: "*",
        element: <NotFound />,
      },

    ],

  },

]);


export default router;