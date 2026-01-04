import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Home from "../components/Home";
import Layout from "../components/Layout";
import Login from "../components/Login";
import Register from "../components/Register";
import UserAccount from "../components/UserAccount";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        path: "",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/user-account-setting",
        element: <UserAccount />,
      },
    ],
  },
]);

export default router;
