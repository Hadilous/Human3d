import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei"; // Keep it safe
import { useState, useRef, useEffect } from "react";

import HeartModel from "./components/HeartModel";
import InfoPanel from "./components/InfoPanel";
import heartInfo from "./data/heartInfo";

function App() {
  const [selectedMesh, setSelectedMesh] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const organs = Object.keys(heartInfo);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        backgroundImage: "url('./h3.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",

      }}
    >
      <div
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          position: "absolute",
          right: 15,
          top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(0,0,0,0.7)",
          color: "white",
          width: 30,
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 11,
          borderRadius: 6,
          fontSize: 22,
        }}
      >
        {menuOpen ? ">" : "<"}
      </div>

      <Canvas
        camera={{ position: [25, 0, 40], fov: 50 }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 10, 10]}
          intensity={1}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight
          position={[-10, -10, 5]}
          intensity={0.5}
        />
       
        {/* Heart model */}
        <HeartModel
          selectedPart={selectedMesh}
          onSelect={setSelectedMesh}
        />

        {/* Controls */}
        <OrbitControls enablePan={true} enableZoom={true} />
      </Canvas>

      {menuOpen && (
        <div
          style={{
            position: "absolute",
            right: 55,
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(0,0,0,0.6)",
            padding: 12,
            borderRadius: 8,
            zIndex: 10,
          }}
        >
          {organs.map((name) => (
            <div
              key={name}
              onClick={() => setSelectedMesh(name)}
              style={{
                color: "white",
                marginBottom: 8,
                cursor: "pointer",
              }}
            >
              {heartInfo[name].name}
            </div>
          ))}
        </div>
      )}

      {selectedMesh && (
        <button
          onClick={() => setSelectedMesh(null)}
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            width: "100px",
            height: "70px",
            borderRadius: "50%",
            border: "none",
            background: "rgba(0, 0, 0, 0.7)",
            color: "#fff",
            fontSize: "20px",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
            zIndex: 10,
          }}
          aria-label="Close">
         Close
        </button>
      )}


      {/* Info panel */}
      <InfoPanel info={selectedMesh ? heartInfo[selectedMesh] : null} />
    </div>
  );
}

export default App;
