import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import "./styles/main.css";
import Register from "./pages/Register";

import Home from "./pages/Home";
import Parking from "./pages/Parking";
import About from "./pages/About";
import Gps from "./pages/GPS";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Profile from "./pages/profil";

function App() {
  const isLoggedIn = !!localStorage.getItem("token");

  return (
    <BrowserRouter>

      {/* 🔝 NAVBAR */}
      <div className="navbar">
        <div className="logo">Smart Parking</div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/parking">Parking</Link>
          <Link to="/Gps">Gps</Link>
          <Link to="/About">About</Link>
          <Link to="/contact">Contact</Link>

          {/* 👇 Show Profile ONLY if logged in */}
          {isLoggedIn && <Link to="/profil">Profile</Link>}

          {/* 👇 Show Login ONLY if NOT logged in */}
          {!isLoggedIn && <Link to="/login">Login</Link>}
        </div>
      </div>

      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Parking" element={<Parking />} />
          <Route path="/Gps" element={<Gps />} />
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/profil"
            element={
              isLoggedIn ? <Profile /> : <Navigate to="/login" />
            }
          />
        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;