import React from "react";
import ReactDOM from "react-dom/client";//connects React to the browser.
import { BrowserRouter } from "react-router-dom";//imports the routing system.

import App from "./App";
import "./index.css";
import { EmployeeProvider } from "./context/EmployeeContext";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
       <EmployeeProvider>

    <App />

  </EmployeeProvider>
    </BrowserRouter>
  </React.StrictMode>
);