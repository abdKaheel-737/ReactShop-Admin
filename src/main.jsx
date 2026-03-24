import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Auth from "./pages/Auth.jsx";
import LogIn from "./pages/LogIn.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";

import AllProducts from "./pages/AllProducts.jsx";
import { AddPruducts } from "./pages/AddPruducts.jsx";
import EditProduct from "./pages/EditProduct.jsx";

const router = createBrowserRouter([
  {
    path: "",
    element: <Auth />,
    children: [
      {
        path: "",
        element: <LogIn />,
      },
      {
        path: "register",
        element: <Register />,
      },
    ],
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
    children: [
      {
        path: "",
        element: <AllProducts />,
      },
      {
        path: "add",
        element: <AddPruducts />,
      },
      {
        path: "edit/:id",
        element: <EditProduct />,
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
