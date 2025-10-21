import App from "./App";
import './global.css'
import { createRoot } from "react-dom/client";
import 'react-toastify/dist/ReactToastify.css';
import GlobalContext from './globalContext/ContextFile'

createRoot(document.getElementById('root')).render(
    <GlobalContext>
        <App/>
    </GlobalContext>
)