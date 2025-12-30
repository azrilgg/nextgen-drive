"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Float, Stars, Torus, Octahedron } from "@react-three/drei";
import { useState, useRef } from "react";

function FloatingShape({ position, color, speed }) {
    const mesh = useRef();

    useFrame((state, delta) => {
        mesh.current.rotation.x += delta * speed;
        mesh.current.rotation.y += delta * 0.5 * speed;
    });

    return (
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
            <mesh ref={mesh} position={position}>
                <octahedronGeometry args={[1, 0]} />
                <meshStandardMaterial color={color} wireframe emissive={color} emissiveIntensity={0.5} />
            </mesh>
        </Float>
    );
}

function MainModel() {
    const mesh = useRef();
    useFrame((state, delta) => {
        mesh.current.rotation.y += delta * 0.2;
    });

    return (
        <mesh ref={mesh} position={[0, -0.5, 0]}>
            <torusGeometry args={[2.5, 0.2, 16, 100]} />
            <meshStandardMaterial color="#38bdf8" roughness={0.1} metalness={1} emissive="#2563eb" emissiveIntensity={0.8} />
        </mesh>
    );
}

export default function ThreeBackground() {
    return (
        <div className="absolute inset-0 z-0 opacity-40">
            <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
                <fog attach="fog" args={["#0f172a", 5, 20]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#38bdf8" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#2563eb" />

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                <Environment preset="city" />

                <MainModel />
                <FloatingShape position={[-4, 2, -2]} color="#00ffff" speed={0.5} />
                <FloatingShape position={[4, -2, -3]} color="#ff00ff" speed={0.7} />
                <FloatingShape position={[0, 4, -5]} color="#ffff00" speed={0.3} />

                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
        </div>
    );
}
