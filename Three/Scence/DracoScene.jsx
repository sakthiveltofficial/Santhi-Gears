"use client";

import { Float } from "@react-three/drei";
import { Draco } from "../Model/Draco";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export function DracoScene({ cameraControlsRef, intro }) {
  const hasIntroPlayed = useRef(false);

  useFrame(() => {
    if (cameraControlsRef.current && !hasIntroPlayed.current) {
      intro();
      hasIntroPlayed.current = true;
    }
  });

  return (
    // <Float>
      <Draco />
    // </Float>
  );
}
