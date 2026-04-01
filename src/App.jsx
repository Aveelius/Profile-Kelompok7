import React from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

// Assets
import fotoIqbal from "./assets/Iqbal.jpeg";
import fotoNizar from "./assets/Nizar.jpeg";
import fotoRafi from "./assets/Rafi.jpeg";

// Pages
import ProfileNizar from "./pages/Nizar/App";
import ProfileRafi from "./pages/Rafi/App";
import ProfileIqbal from "./pages/Iqbal/App";

// Data
const teamMembers = [
  { id: 1, name: "Nizar", photo: fotoNizar, path: "/nizar" },
  { id: 2, name: "Rafi", photo: fotoRafi, path: "/rafi" },
  { id: 3, name: "Iqbal", photo: fotoIqbal, path: "/iqbal" },
];

// Dashboard Component
const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      key="list"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ textAlign: "center" }}
    >
      <h1 style={{ marginBottom: "40px" }}>Profil Kelompok 11</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {teamMembers.map((member) => (
          <motion.div
            key={member.id}
            onClick={() => navigate(member.path)}
            whileHover={{ y: -10, scale: 1.05 }}
            style={{
              backgroundColor: "#16213e",
              padding: "20px",
              borderRadius: "15px",
              width: "150px",
              cursor: "pointer",
              border: "1px solid #0f3460",
            }}
          >
            <div
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                overflow: "hidden",
                margin: "0 auto 10px",
                border: "2px solid #e94560",
              }}
            >
              <img
                src={member.photo}
                alt={member.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>

            <p style={{ fontWeight: "bold", margin: 0 }}>
              {member.name}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

// Main App
const App = () => {
  return (
    <BrowserRouter>
      <div
        style={{
          backgroundColor: "#1a1a2e",
          minHeight: "100vh",
          color: "white",
          padding: "40px",
          fontFamily: "sans-serif",
        }}
      >
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/nizar" element={<ProfileNizar />} />
            <Route path="/rafi" element={<ProfileRafi />} />
            <Route path="/iqbal" element={<ProfileIqbal />} />
          </Routes>
        </AnimatePresence>
      </div>
    </BrowserRouter>
  );
};

export default App;