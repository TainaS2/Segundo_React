import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Genero from "./pages/Genero";
import Detalhes from "./pages/Detalhes";
import Car from "./pages/Carrinho";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Login />
    },
    {
        path: "/home",
        element: <Home />
    },
    {
        path: "/genero/:genero", 
        element: <Genero />
    },
    {
        path: "/detalhes/:id",
        element: <Detalhes />
    },
    {
        path: "/car",
        element: <Car />
    }
]);

export default router;

