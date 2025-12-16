import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Newscontextprovider } from "./context/Newscontext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
 
    <Newscontextprovider>
      <App />
    </Newscontextprovider>
)
