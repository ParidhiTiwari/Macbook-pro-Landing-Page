import React from "react";
import { Canvas } from "@react-three/fiber";
import "./style.css";
import { Environment, OrbitControls, ScrollControls } from "@react-three/drei";
import MacContainer from "./MacContainer";
import environmentTexture from "./assets/studio_small_09_4k.exr";

const navItems = [
  "iPhone",
  "iPad",
  "services",
  "ios",
  "mac",
  "products",
];

const App = () => {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
        <div className="flex gap-8 text-white text-sm font-[400] opacity-80 whitespace-nowrap">
          {navItems.map((item, i) => (
            <a key={i} href="#" className="hover:opacity-100 transition">
              {item}
            </a>
          ))}
        </div>

        {/* subtle divider */}
        <div className="mt-3 h-px w-[420px] bg-white/10" />
      </div>

      {/* HERO TEXT */}
      <div className="pointer-events-none absolute top-[15%] left-1/2 -translate-x-1/2 flex flex-col items-center text-center text-white z-10">
        <h1 className="hero-title">macbook pro.</h1>
        <h3 className="hero-sub">Oh so pro!</h3>
        <p className="hero-desc">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Quo sit recusandae pariatur laborum.
        </p>
      </div>

      {/* CANVAS */}
      <Canvas
        className="absolute inset-0"
        camera={{ fov: 12, position: [0, -10, 220] }}
      >
        <OrbitControls enableZoom={false} />
        <Environment files={environmentTexture} />
        <ScrollControls pages={3}>
          <MacContainer />
        </ScrollControls>
      </Canvas>

    </div>
  );
};

export default App;
