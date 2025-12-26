import React, { useEffect, useRef } from "react";
import { useGLTF, useScroll, useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const MacContainer = () => {
  const model = useGLTF("/mac.glb");
  const tex = useTexture("/red.jpg");
  const screenRef = useRef(null);
  const matteRef = useRef(null);
  const scroll = useScroll();

  useEffect(() => {
    model.scene.traverse((child) => {
      if (child.name && child.name.toLowerCase().includes("screen")) {
        screenRef.current = child;
        // closed position
        child.rotation.x = THREE.MathUtils.degToRad(-180);
      }
      // Find matte mesh
      if (child.name && child.name.toLowerCase().includes("matte")) {
        matteRef.current = child;
        if (child.material) {
          const materials = Array.isArray(child.material) ? child.material : [child.material];
          materials.forEach((material) => {
            if (material) {
              material.map = tex;
              material.emissiveIntensity = 0;
              material.metalness = 0;
              material.roughness = 1;
            }
          });
        }
      }
    });
  }, [model, tex]);

  useFrame((_, delta) => {
    if (!screenRef.current) return;
  
    const progress = THREE.MathUtils.clamp(scroll.offset, 0, 1);
  
    // define start and end rotations
    const closedQuat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(THREE.MathUtils.degToRad(-180), 0, 0)
    );
  
    const openQuat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(THREE.MathUtils.degToRad(90), 0, 0)
    );
  
    // interpolate via shortest path
    screenRef.current.quaternion.slerpQuaternions(
      closedQuat,
      openQuat,
      progress
    );
  });
  

  return (
    <group position={[0, -18, 20]}>
      <primitive object={model.scene} />
    </group>
  );
};

export default MacContainer;
