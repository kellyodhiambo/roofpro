import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Products from "../pages/products/page";
import ProductDetail from "../pages/products/detail";
import Cart from "../pages/cart/page";
import { CountyLanding, CountyProductLanding, NyanzaLanding, SEOGuidePage } from "../pages/seo/local-pages";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/products",
    element: <Products />,
  },
  {
    path: "/products/:slug",
    element: <ProductDetail />,
  },
  {
    path: "/mabati-delivery/nyanza",
    element: <NyanzaLanding />,
  },
  {
    path: "/mabati-delivery/:county/:product",
    element: <CountyProductLanding />,
  },
  {
    path: "/mabati-delivery/:county",
    element: <CountyLanding />,
  },
  {
    path: "/guides/:slug",
    element: <SEOGuidePage />,
  },
  {
    path: "/cart",
    element: <Cart />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
