import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AuthLayout from "../layouts/AuthLayout";
import Games from "../pages/Games";
import About from "../pages/About";
import Profile from "../pages/Profile";
import Protected from "./Protected";
import GamesDetails from "../pages/GamesDetails";
import ForgetPassword from "./../pages/ForgetPassword";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children: [
      {
        path: "",
        element: <Home></Home>,
      },

      {
        path: "games/:details",

        element: (
          <Protected>
            <GamesDetails></GamesDetails>
          </Protected>
        ),
      },
      {
        path: "about",
        element: <About></About>,
      },
      {
        path: "my-profile",
        element: <Profile></Profile>,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "login",
        element: <Login></Login>,
      },
      {
        path: "register",
        element: <Register></Register>,
      },
      {
        path: "forgetpassword",
        element: <ForgetPassword></ForgetPassword>,
      },
    ],
  },
  {
    path: "/news",
    element: <h2>News layout</h2>,
  },
  {
    path: "/*",
    element: <h2>Error 404</h2>,
  },
]);
export default router;
