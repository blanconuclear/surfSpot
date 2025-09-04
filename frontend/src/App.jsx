import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import NavBar from "./components/NavBar";
import { ToastContainer } from "react-toastify";
import { AuthProvider } from "./context/AuthContext";
import PrivateRoute from "./components/PrivateRoute";
import Dashboard from "./pages/Dashboard";
import CreateSpot from "./pages/CreateSpot";
import FavoriteSpots from "./pages/FavoriteSpots";
import SpotDetail from "./components/SpotDetail";
import SpotsByRegion from "./components/SpotsByRegion";
import AOSInitializer from "./components/AOSInitializer";
import PoliticaPrivacidad from "./components/politicaPrivacidad";
import PoliticaCookies from "./components/PoliticaCookies";
import ScrollToTop from "./components/ScrollToTop";
import PoliticaAvisoLegal from "./components/PoliticaAvisoLegal";

function App() {
  return (
    <div>
      <AuthProvider>
        <BrowserRouter>
          <NavBar />
          <div>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />

              <Route
                path="/create-spot"
                element={
                  <PrivateRoute>
                    <CreateSpot />
                  </PrivateRoute>
                }
              />

              <Route
                path="/favorite-spots"
                element={
                  <PrivateRoute>
                    <FavoriteSpots />
                  </PrivateRoute>
                }
              />

              <Route
                path="/spot/:id"
                element={
                  <PrivateRoute>
                    <SpotDetail />
                  </PrivateRoute>
                }
              />

              <Route
                path="/spots-region"
                element={
                  <PrivateRoute>
                    <SpotsByRegion />
                  </PrivateRoute>
                }
              />

              <Route
                path="/politica-privacidad"
                element={<PoliticaPrivacidad />}
              />
              <Route path="/politica-cookies" element={<PoliticaCookies />} />

              <Route path="/aviso-legal" element={<PoliticaAvisoLegal />} />
            </Routes>
          </div>
          <Footer />
          {/* componente de notificaciones */}
          <ToastContainer position="bottom-right" />
          {/* componente de animaciones */}
          <AOSInitializer />
          {/* reset scroll */}
          <ScrollToTop />
        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}

export default App;
