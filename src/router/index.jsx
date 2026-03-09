import { createBrowserRouter } from "react-router-dom";
import App from "../App.jsx";
import About from "../pages/About.jsx";
import Home from "../pages/Home.jsx";
import Products from "../pages/Products.jsx";
import ProductDetails from "../pages/ProductDetails.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      {
        path: "products",
        element: <Products />,
        children: [{ path: ":ID", element: <ProductDetails /> }],
      },
    ],
  },

  { path: "*", element: <h1>404 not found</h1> },
]);
