import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import NewChat from "./pages/NewChat.jsx";
import DeleteAll from "./pages/DeleteAll.jsx";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ThemeProvider } from "./components/Context.jsx";
import Navbar from "./components/ui/Navbar.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navbar />,
    children: [
      {
        index: true,
        element: <NewChat />,
      },
      {
        path: "delete-all",
        element: <DeleteAll />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
);
