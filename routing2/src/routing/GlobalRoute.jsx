import { createBrowserRouter } from "react-router-dom";
import Landing from "../pages/LandingPage/Landing";
import Home from "../pages/home/Home";
import Layout from "../Layout";
import Signup from "../pages/signup/SignUp";
import Login from "../pages/login/Login"
import AllCorses from "../pages/all courses/AllCorses";
import Cart from "../pages/cart/Cart";

export const routing = createBrowserRouter([
    {
        path:'/',
        element:<Layout/>,
        children:[
            {
                path:'/',
                element:<Landing/>,
            },
            {
                path:'/home',
                element:<Home/>,
                children:[
                    
                ]
            },
            {
                path:'/login',
                element:<Login/>
            },
            {
                path:'/signup',
                element:<Signup/>
            },
            {
                path: '/home/allCourses',
                element:<AllCorses/>
            },
            {
                path : '/home/cart',
                element: <Cart/>
            }
        ]


    },
    
])