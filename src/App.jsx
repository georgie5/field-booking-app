import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ClientHome from "./pages/ClientHome";
import AdminDashboard from "./pages/AdminDashboard";
import { NotFound } from "./pages/NotFound";

function App() {
  const router = createBrowserRouter([
    { path: "/", element: <ClientHome /> },
    { path: "/admindashboard", element: <AdminDashboard /> },
    { path: "*", element: <NotFound /> },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
