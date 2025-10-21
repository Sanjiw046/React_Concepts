import { createRoot } from "react-dom/client";
import App from "./App";
import Counter1 from "./Component/Counter1";


createRoot(document.getElementById('root')).render(
    <>
        {/* <App/> */}
        <Counter1/>
    </>
)