import { createBrowserRouter } from "react-router-dom";
import Home from "../page/home/Home";
import Login from "../page/login/Login";
import Signup from "../page/signup/Signup";
import UpdateData from "../Coponent/UpdateData";

export const routing = createBrowserRouter([
    {
        path: '/',
        element: <Home/>,
    },
    {
        path: '/login',
        element: <Login/>,
    },
    {
        path: '/signup',
        element: <Signup/>,
    },
    {
        path: '/update',
        element: <UpdateData/>,
    }
    
])