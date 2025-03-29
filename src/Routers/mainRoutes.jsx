import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home";
import Error from "../pages/Error";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PrivateRoute from "./PrivateRoute";
import Kitchen from "../pages/Kitchen";
import Generate from "../pages/Generate";
import Paintings from "../pages/Paintings";
import PaintingDetails from "../pages/PaintingsDetails";
import ChatWithAI from "../pages/ChatWithAI";

const mainRoutes = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout></RootLayout>,
    errorElement: <Error></Error>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "login",
        element: <Login></Login>,
      },
      {
        path: "generate",
        element: (
          <PrivateRoute>
            <Generate />
          </PrivateRoute>
        ),
      },
      {
        path: "registration",
        element: <Register></Register>,
      },
      {
        path: "paintings",
        element: (
          <PrivateRoute>
            <Paintings />
          </PrivateRoute>
        ),
      },
      {
        path: "/paintings/:id",
        element: (
          <PrivateRoute>
            <PaintingDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "/chat-with-ai",
        element: <ChatWithAI />,
      },
    ],
  },
]);

export default mainRoutes;
