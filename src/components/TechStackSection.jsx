import * as THREE from "three";
import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import {
    BallCollider,
    Physics,
    RigidBody,
    CylinderCollider,
} from "@react-three/rapier";

const techNames = [
    "React",
    "Node.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "MongoDB",
    "Tailwind",
    "GSAP",
    "Three.js",
    "Framer",
    "Python",
    "Java",
    "Express"
];

// Optimize geometry: lower polygon count for massive performance boost
const sphereGeometry = new THREE.SphereGeometry(1, 16, 16);

const generateSpheres = (count = 25) => {
    return [...Array(count)].map((_, i) => ({
        scale: 0.8,
        text: techNames[Math.floor(Math.random() * techNames.length)],
        color: "#ffffff",
    }));
};

const spheres = generateSpheres();

function SphereGeo({
    vec = new THREE.Vector3(),
    scale,
    text,
    color,
    r = THREE.MathUtils.randFloatSpread,
    isActive,
}) {
    const api = useRef(null);

    useFrame((_state, delta) => {
        if (!isActive) return;
        try {
            delta = Math.min(0.1, delta);

            if (api.current) {
                const impulse = vec
                    .copy(api.current.translation())
                    .normalize()
                    .multiply(
                        new THREE.Vector3(
                            -50 * delta * scale,
                            -150 * delta * scale,
                            -50 * delta * scale
                        )
                    );
                api.current.applyImpulse(impulse, true);
            }
        } catch (e) { }
    });

    return (
        <RigidBody
            linearDamping={0.75}
            angularDamping={0.15}
            friction={0.2}
            position={[r(20), r(20) - 25, r(20) - 10]}
            ref={api}
            colliders={false}
            enabledRotations={[false, false, false]}
        >
            <BallCollider args={[scale]} />
            <CylinderCollider
                rotation={[Math.PI / 2, 0, 0]}
                position={[0, -scale, 0]}
                args={[0.05 * scale, 0.2 * scale]}
            />

            <mesh
                scale={scale}
                geometry={sphereGeometry}
            >
                {/* Black matte balloon */}
                <meshPhysicalMaterial
                    color={"#1A1A1A"}
                    metalness={0.05}
                    roughness={0.4}
                    clearcoat={0.3}
                    clearcoatRoughness={0.15}
                />
            </mesh>

            <Text
                position={[0, 0, scale + 0.05]}
                fontSize={0.22}
                color="#ffffff"
                anchorX="center"
                anchorY="middle"
                fontWeight={800}
                letterSpacing={0.1}
            >
                {text}
            </Text>
        </RigidBody>
    );
}

function Pointer({ vec = new THREE.Vector3(), isActive }) {
    const ref = useRef(null);

    useFrame(({ pointer, viewport }) => {
        if (!isActive) return;
        try {
            const targetVec = vec.lerp(
                new THREE.Vector3(
                    (pointer.x * viewport.width) / 2,
                    (pointer.y * viewport.height) / 2,
                    0
                ),
                0.2
            );
            ref.current?.setNextKinematicTranslation(targetVec);
        } catch (e) { }
    });

    return (
        <RigidBody
            position={[100, 100, 100]}
            type="kinematicPosition"
            colliders={false}
            ref={ref}
        >
            <BallCollider args={[2]} />
        </RigidBody>
    );
}

const TechStackSection = () => {
    const [isActive, setIsActive] = useState(false);
    const sectionRef = useRef(null);

    // Activates physics only when section is visible
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsActive(entry.isIntersecting);
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div id="tech" ref={sectionRef} className="w-full h-full relative overflow-hidden bg-white">

            {/* Matched Abstract Ambient Elements - Inverted to Black over White */}
            <div className="absolute top-[30%] left-[10%] w-[350px] h-[350px] rounded-full mix-blend-multiply opacity-20 blur-[100px] animate-pulse pointer-events-none z-0" style={{ background: 'radial-gradient(circle, #000000 0%, #222222 40%, transparent 70%)' }}></div>
            <div className="absolute bottom-[20%] right-[5%] w-[450px] h-[450px] rounded-full mix-blend-multiply opacity-10 blur-[120px] pointer-events-none z-0" style={{ background: 'radial-gradient(circle, #000000 0%, #111111 40%, transparent 70%)' }}></div>
            <div className="absolute top-[15%] right-[20%] w-24 h-48 rounded-full border border-black/10 shadow-[0_0_30px_rgba(0,0,0,0.05)] bg-gradient-to-b from-transparent to-black/5 backdrop-blur-[2px] pointer-events-none opacity-40 z-0"></div>

            <div className="absolute inset-x-0 top-16 z-10 flex flex-col items-center pointer-events-none">
                <div className="text-[#0C0C0C]/70 uppercase tracking-[0.3em] text-xs font-bold mb-4">
                    Our Technology
                </div>
                <h2 className="text-[#0C0C0C] font-sans font-black tracking-tight text-[clamp(2.5rem,5vw,80px)] text-center leading-none">
                    Tools that build worlds.
                </h2>
            </div>

            <Canvas
                gl={{ powerPreference: "high-performance", antialias: false }}
                camera={{ position: [0, 0, 20], fov: 35, near: 1, far: 100 }}
                onCreated={(state) => (state.gl.toneMappingExposure = 1.2)}
                className="w-full h-full"
            >
                <React.Suspense fallback={null}>
                    <ambientLight intensity={2.5} />
                    <spotLight
                        position={[20, 20, 25]}
                        penumbra={1}
                        angle={0.2}
                        color="white"
                    />
                    <directionalLight position={[0, 5, -4]} intensity={2.5} />

                    <Physics gravity={[0, 2, 0]}> {/* Slight upward antigravity for balloons */}
                        <Pointer isActive={isActive} />
                        {spheres.map((props, i) => (
                            <SphereGeo
                                key={i}
                                {...props}
                                isActive={isActive}
                            />
                        ))}
                    </Physics>
                </React.Suspense>
            </Canvas>
        </div>
    );
};

export default TechStackSection;
