import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Html } from "@react-three/drei";
import { EffectComposer, Glitch } from "@react-three/postprocessing";
import { Suspense, useRef, useState } from "react";

function CraneScene() {
  const crane = useGLTF("/models/crane.glb");
  const bridge = useGLTF("/models/bridge.glb");

  const armRef = useRef();
  const [glitchOn, setGlitchOn] = useState(false);
  const [broken, setBroken] = useState(false);

  useFrame(() => {
    if (!armRef.current) return;

    if (!broken) {
      // smooth lifting animation
      armRef.current.rotation.z += 0.002;

      // after certain angle -> break
      if (armRef.current.rotation.z > 0.5) {
        setBroken(true);
        setGlitchOn(true);

        // stop glitch effect after 1.5 sec
        setTimeout(() => setGlitchOn(false), 1500);
      }
    } else {
      // shaking / malfunction effect
      armRef.current.rotation.z += (Math.random() - 0.5) * 0.01;
      armRef.current.position.x += (Math.random() - 0.5) * 0.005;
    }
  });

  return (
    <>
      <primitive object={bridge.scene} scale={1.2} position={[0, -1, 0]} />
      <primitive object={crane.scene} scale={1.2} ref={armRef} />

      {glitchOn && (
        <EffectComposer>
          <Glitch delay={[1, 1]} duration={[0.5, 0.8]} />
        </EffectComposer>
      )}
    </>
  );
}

export default function Test() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Canvas camera={{ position: [5, 5, 8], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <Suspense fallback={null}>
          <CraneScene />
        </Suspense>
        <OrbitControls enableZoom={false} />

        <Html center>
          <div
            style={{
              color: "yellow",
              fontSize: "3rem",
              fontWeight: "800",
              textShadow: "0 0 10px black",
              textAlign: "center",
            }}
          >
            404 – WORK HALTED
            <br />
            <span style={{ fontSize: "1rem" }}>
              Our crane malfunctioned. Let’s get you back on track.
            </span>
          </div>
        </Html>
      </Canvas>
    </div>
  );
}
