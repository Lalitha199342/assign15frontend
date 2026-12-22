import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import App from "./App.jsx";
import { StoreContextProvider} from "./StoreContext.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <BrowserRouter>
            <StoreContextProvider>
                <App />
            </StoreContextProvider>
        </BrowserRouter>
    </React.StrictMode>
);