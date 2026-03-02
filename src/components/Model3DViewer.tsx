"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

interface Model3DViewerProps {
    gender: "male" | "female";
    color: string;
}

function HumanFigure({ gender, color }: { gender: "male" | "female"; color: string }) {
    const groupRef = useRef<THREE.Group>(null);
    const materialColor = useMemo(() => new THREE.Color(color), [color]);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
            groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.05;
        }
    });

    const isMale = gender === "male";
    const skinColor = new THREE.Color("#e8b89d");
    const accentColor = new THREE.Color(color);

    return (
        <group ref={groupRef} position={[0, -1.2, 0]}>
            {/* Head */}
            <mesh position={[0, 2.1, 0]}>
                <sphereGeometry args={[0.22, 32, 32]} />
                <meshStandardMaterial color={skinColor} roughness={0.5} metalness={0.1} />
            </mesh>

            {/* Hair */}
            <mesh position={[0, 2.25, isMale ? -0.02 : -0.04]}>
                <sphereGeometry args={[isMale ? 0.2 : 0.24, 32, 32]} />
                <meshStandardMaterial color={isMale ? "#2d1b12" : "#1a0a05"} roughness={0.8} />
            </mesh>
            {!isMale && (
                <mesh position={[0, 2.0, -0.1]}>
                    <capsuleGeometry args={[0.12, 0.4, 16, 16]} />
                    <meshStandardMaterial color="#1a0a05" roughness={0.8} />
                </mesh>
            )}

            {/* Neck */}
            <mesh position={[0, 1.82, 0]}>
                <capsuleGeometry args={[0.08, 0.1, 8, 8]} />
                <meshStandardMaterial color={skinColor} roughness={0.5} />
            </mesh>

            {/* Torso - suit jacket */}
            <mesh position={[0, 1.35, 0]}>
                <capsuleGeometry args={[isMale ? 0.28 : 0.24, isMale ? 0.55 : 0.5, 16, 16]} />
                <meshStandardMaterial color={accentColor} roughness={0.4} metalness={0.2} />
            </mesh>

            {/* Tie / Necklace */}
            {isMale ? (
                <mesh position={[0, 1.5, 0.2]}>
                    <boxGeometry args={[0.06, 0.35, 0.02]} />
                    <meshStandardMaterial color="#dc2626" roughness={0.5} />
                </mesh>
            ) : (
                <mesh position={[0, 1.6, 0.2]}>
                    <torusGeometry args={[0.06, 0.01, 16, 32]} />
                    <meshStandardMaterial color="#fbbf24" roughness={0.3} metalness={0.8} />
                </mesh>
            )}

            {/* Left Arm */}
            <group position={[isMale ? 0.38 : 0.32, 1.45, 0]} rotation={[0, 0, -0.15]}>
                <mesh>
                    <capsuleGeometry args={[0.07, 0.35, 8, 8]} />
                    <meshStandardMaterial color={accentColor} roughness={0.4} metalness={0.2} />
                </mesh>
                {/* Hand */}
                <mesh position={[0, -0.28, 0]}>
                    <sphereGeometry args={[0.06, 16, 16]} />
                    <meshStandardMaterial color={skinColor} roughness={0.5} />
                </mesh>
            </group>

            {/* Right Arm */}
            <group position={[isMale ? -0.38 : -0.32, 1.45, 0]} rotation={[0, 0, 0.15]}>
                <mesh>
                    <capsuleGeometry args={[0.07, 0.35, 8, 8]} />
                    <meshStandardMaterial color={accentColor} roughness={0.4} metalness={0.2} />
                </mesh>
                <mesh position={[0, -0.28, 0]}>
                    <sphereGeometry args={[0.06, 16, 16]} />
                    <meshStandardMaterial color={skinColor} roughness={0.5} />
                </mesh>
            </group>

            {/* Belt */}
            <mesh position={[0, 1.0, 0]}>
                <cylinderGeometry args={[isMale ? 0.25 : 0.22, isMale ? 0.25 : 0.22, 0.06, 16]} />
                <meshStandardMaterial color="#1a1a2e" roughness={0.5} />
            </mesh>

            {/* Legs */}
            <mesh position={[0.12, 0.5, 0]}>
                <capsuleGeometry args={[0.09, 0.65, 8, 8]} />
                <meshStandardMaterial color={isMale ? "#1e293b" : accentColor} roughness={0.5} metalness={0.1} />
            </mesh>
            <mesh position={[-0.12, 0.5, 0]}>
                <capsuleGeometry args={[0.09, 0.65, 8, 8]} />
                <meshStandardMaterial color={isMale ? "#1e293b" : accentColor} roughness={0.5} metalness={0.1} />
            </mesh>

            {/* Shoes */}
            <mesh position={[0.12, 0.08, 0.04]}>
                <boxGeometry args={[0.1, 0.08, 0.2]} />
                <meshStandardMaterial color="#0f0f23" roughness={0.4} metalness={0.3} />
            </mesh>
            <mesh position={[-0.12, 0.08, 0.04]}>
                <boxGeometry args={[0.1, 0.08, 0.2]} />
                <meshStandardMaterial color="#0f0f23" roughness={0.4} metalness={0.3} />
            </mesh>

            {/* Platform / Glow disc */}
            <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.5, 64]} />
                <meshStandardMaterial
                    color={accentColor}
                    transparent
                    opacity={0.15}
                    emissive={accentColor}
                    emissiveIntensity={0.5}
                />
            </mesh>
        </group>
    );
}

export default function Model3DViewer({ gender, color }: Model3DViewerProps) {
    return (
        <div className="model-viewer-container">
            <Canvas
                camera={{ position: [0, 0.5, 3], fov: 40 }}
                style={{ background: "transparent" }}
            >
                <ambientLight intensity={0.4} />
                <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
                <directionalLight position={[-3, 3, -3]} intensity={0.3} color={color} />
                <spotLight
                    position={[0, 5, 0]}
                    intensity={0.5}
                    angle={0.5}
                    penumbra={1}
                    color={color}
                />
                <pointLight position={[0, -1, 2]} intensity={0.3} color={color} />

                <HumanFigure gender={gender} color={color} />
                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    minPolarAngle={Math.PI / 4}
                    maxPolarAngle={Math.PI / 1.8}
                    autoRotate
                    autoRotateSpeed={1.5}
                />
                <Environment preset="city" />
            </Canvas>

            <style jsx>{`
        .model-viewer-container {
          width: 100%;
          height: 450px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: radial-gradient(ellipse at 50% 100%, ${color}15 0%, transparent 60%),
                      linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%);
          border: 1px solid var(--border-card);
          position: relative;
        }
      `}</style>
        </div>
    );
}
