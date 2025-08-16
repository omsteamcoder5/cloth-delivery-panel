import { createBrowserRouter, RouterProvider, Route, createRoutesFromElements } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import NotFound from "../pages/NotFound";
import Contact from "../pages/Contact";
import Projects from "../pages/Projects";
import Gallery from "../pages/Gallery";
import ProfilePage from "../pages/ProfilePage"; 
import DeliveredOrders from "../pages/DeliveredOrders";

// Define routes using JSX elements
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout />}>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="projects" element={<Projects />} />
      <Route path="gallery" element={<Gallery />} />
      <Route path="profile" element={<ProfilePage />} />
      <Route path="deliveries" element={<DeliveredOrders />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  )
);

const AppRoutes = () => {
  return <RouterProvider router={router} />;
};

export default AppRoutes;
