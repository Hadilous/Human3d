import { useLoader, useFrame } from "@react-three/fiber";
import { useEffect, useState } from "react";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import * as THREE from "three";
import { useRef } from "react";


function HeartModel({ onSelect, selectedPart }) {
  const gltf = useLoader(GLTFLoader, "/human.glb");

  const originalMaterials = useRef(new Map());
  const [focusedMesh, setFocusedMesh] = useState(null);

  const animationSpeed = 0.1; // adjust speed
  const [targetPosition, setTargetPosition] = useState(new THREE.Vector3());
  const [targetScale, setTargetScale] = useState(new THREE.Vector3(1.5, 1.5, 1.5));

  const breathRef = useRef(0);

  // Traverse for highlight
  gltf.scene.traverse((child) => {
    if (child.isMesh && !child.userData.isClone) {
      if (!originalMaterials.current.has(child)) {
        originalMaterials.current.set(child, child.material);
      }

      if (child.name === selectedPart) {
        child.material = new THREE.MeshStandardMaterial({
          color: "#ff4d4d",
          emissive: "#550000",
        });
      } else {
        child.material = originalMaterials.current.get(child);
      }
    }
  });

  useFrame((state, delta) => {
    breathRef.current += delta;
    const breath = 1 + Math.sin(breathRef.current * 2) * 0.02;

    gltf.scene.scale.set(
      1.5 * breath,
      1.5 * breath,
      1.5 * breath
    );

    if (focusedMesh) {
      focusedMesh.position.lerp(targetPosition, animationSpeed);
      focusedMesh.scale.lerp(targetScale, animationSpeed);
      focusedMesh.rotation.y += 0.01;
  }
});

  
  useEffect(() => {
  if (!selectedPart) {
    if (focusedMesh) {
      gltf.scene.remove(focusedMesh);
      setFocusedMesh(null);
    }
    return;
  }
  let target = null;

  gltf.scene.traverse((child) => {
    if (child.isMesh && child.name === selectedPart) {
      target = child;
    }
  });

  if (target) {
    if (focusedMesh) {
      gltf.scene.remove(focusedMesh);
    }
  
    const clone = target.clone();
    clone.userData.isClone = true;
    clone.material = originalMaterials.current.get(target).clone();
  
    // Start at the original organ position
    clone.position.copy(target.position);
    clone.scale.set(1, 1, 1); // start normal
  
    gltf.scene.add(clone);
    setFocusedMesh(clone);
  
    // Set animation target
    setTargetPosition(new THREE.Vector3(-20, 0, 0));
    setTargetScale(new THREE.Vector3(1.5, 1.5, 1.5));
  }

}, [selectedPart]);


  return (
    <primitive
      object={gltf.scene}
      scale={1.5}
      position={[23, -4, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(e.object.name);
      }}
    />

    
  );
  
}

export default HeartModel;
