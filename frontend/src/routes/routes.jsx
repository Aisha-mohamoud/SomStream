import { Routes, Route } from "react-router-dom";

import Home from "../Pages/Home";
import Movies from "../Pages/Movies";
import MovieDetails from "../Pages/MovieDetails";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Favorites from "../Pages/Favorites";
import ProtectedRoute from "../components/ProtectedRoute";

// Static Pages
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import Privacy from "../Pages/Privacy";
import Terms from "../Pages/Terms";
import FAQ from "../Pages/FAQ";
import Help from "../Pages/Help";
import PageLayout from "../components/PageLayout";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movies" element={<Movies />} />

      <Route
        path="/movies/:id"
        element={
          <ProtectedRoute>
            <MovieDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/favorites"
        element={
          <ProtectedRoute>
            <Favorites />
          </ProtectedRoute>
        }
      />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Footer Routes */}
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/help" element={<Help />} />
      {/* For simplicity, mapping Support/Careers to existing pages or placeholders */}
      <Route path="/support" element={<Help />} /> 
      <Route path="/careers" element={<PageLayout title="Careers"><p>We are not currently hiring. Check back later!</p></PageLayout>} />
    </Routes>
  );
};

export default AppRoutes;
// Force refresh
