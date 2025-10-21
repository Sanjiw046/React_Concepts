import { createRoot } from "react-dom/client";
import App from "./App";
import './global.css';
import { BrowserRouter } from "react-router-dom";
import GlobalContext from "./context/GlobalContext";

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <GlobalContext>
            <App/>
        </GlobalContext>
    </BrowserRouter>
)