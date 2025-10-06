import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import NotFound from "../components/NotFound";
import Dashboard from "../pages/admin/Dashboard";
import Product from "../pages/admin/Product";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Categories from "../pages/admin/Categories";

export const routers = createBrowserRouter([
    {
        path: "/login",
        element: <Login></Login>
    },
    {
        path: "/register",
        element: <Register></Register>
    },
    {
        path: "*",
        element: <NotFound></NotFound>
    },
    {
        path: "/header",
        element: <Header></Header>
    },
    {
        path: "/sidebar",
        element: <Sidebar></Sidebar>
    },
    {
        path: "/dashboard",
        element: <Dashboard></Dashboard>
    },
    {
        path: "product",
        element: <Product></Product>
    },
    {
        path: "/categories",
        element: <Categories></Categories>
    }
])