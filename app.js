import React from "react";
import { createRoot } from "react-dom/client";
import Header from "./component/Header";
import Body from "./component/Body";
import Footer from "./component/Footer";
import { createBrowserRouter, RouterProvider, Outlet } from "react-dom";
var reactElement = document.getElementById("main-container");
var reactRoot = createRoot(reactElement);
const App = () => {
  return (
    <>
      <Header />
      <Body />
      <Footer/>
    </>

  );
};
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppRoot />,
    children: [
      {
        path: "/home",
        element: <Body />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
    errorElement: <Error />,
  },
]);

//rootReact.render(<AppRoot />);
rootReact.render(<RouterProvider router={appRouter} />);
reactRoot.render(<App />);