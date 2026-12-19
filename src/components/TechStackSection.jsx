import * as THREE from "three";
import React, { useRef, useState, useEffect, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import {
    BallCollider,
    Physics,
    RigidBody,
    CylinderCollider,
} from "@react-three/rapier";

const TECH_CATEGORIES = [
    {
        id: "languages",
        label: "Languages",
        accent: "#FF007F",
        items: [
            { name: "Java", status: "core" },
            { name: "Python", status: "core" },
            { name: "JavaScript", status: "core" },
            { name: "TypeScript", status: "learning" },
        ],
    },
    {
        id: "frontend",
        label: "Frontend",
        accent: "#B600A8",
        items: [
            { name: "React", status: "core" },
            { name: "HTML", status: "core" },
            { name: "CSS", status: "core" },
            { name: "Tailwind", status: "core" },
        ],
    },
    {
        id: "backend",
        label: "Backend",
        accent: "#7621B0",
        items: [
            { name: "Node.js", status: "core" },
            { name: "Express", status: "core" },
            { name: "FastAPI", status: "core" },
        ],
    },
    {
        id: "databases",
        label: "Databases",
        accent: "#00B894",
        items: [
            { name: "MongoDB", status: "core" },
            { name: "MySQL", status: "core" },
            { name: "Firebase", status: "core" },
            { name: "PostgreSQL", status: "learning" },
        ],
    },
    {
        id: "apis",
        label: "APIs",
        accent: "#0984E3",
        items: [
            { name: "REST API", status: "core" },
            { name: "JSON", status: "core" },
        ],
    },
    {
        id: "auth",
        label: "Authentication",
        accent: "#E17055",
        items: [
            { name: "Firebase Auth", status: "core" },
            { name: "JWT", status: "learning" },
        ],
    },
    {
        id: "uiux",
        label: "UI/UX",
        accent: "#BE4C00",
        items: [
            { name: "Figma", status: "core" },
        ],
    },
    {
        id: "tools",
        label: "Tools",
        accent: "#6C5CE7",
        items: [
            { name: "Git", status: "core" },
            { name: "GitHub", status: "core" },
            { name: "Docker", status: "core" },
        ],
    },
];

// Build unique, non-repeating sphere list distinguishing project-used core vs learning skills
const buildUniqueSpheres = () => {
    const seen = new Set();
    const list = [];

    TECH_CATEGORIES.forEach((category) => {
        category.items.forEach((item) => {
            if (!seen.has(item.name)) {
                seen.add(item.name);
                const isCore = item.status === "core";
                list.push({
                    scale: 0.8,
                    text: item.name,
                    status: item.status,
                    categoryId: category.id,
                    accent: category.accent,
                    isCore,
                });
            }
        });
    });

    return list;
};

// Optimize geometry: lower polygon count for massive performance boost
const sphereGeometry = new THREE.SphereGeometry(1, 16, 16);
const spheres = buildUniqueSpheres();

function SphereGeo({
    vec = new THREE.Vector3(),
    targetPos = new THREE.Vector3(),
    impulseVec = new THREE.Vector3(),
    scale,
    text,
    categoryId,
    activeCategory,
    spawnPos,
    centerY = -0.8,
    r = THREE.MathUtils.randFloatSpread,
    isActive,
}) {
    const api = useRef(null);
    const isHighlighted = activeCategory === "all" || activeCategory === categoryId;

    const sphereColor = isHighlighted ? "#1A1A1A" : "#D4D4D8";
    const textColor = isHighlighted ? "#ffffff" : "#52525B";

    useFrame((_state, delta) => {
        if (!isActive) return;
        try {
            delta = Math.min(0.1, delta);

            if (api.current) {
                targetPos.set(0, centerY, 0);
                impulseVec.set(
                    -45 * delta * scale,
                    -65 * delta * scale,
                    -45 * delta * scale
                );
                const impulse = vec
                    .copy(api.current.translation())
                    .sub(targetPos)
                    .normalize()
                    .multiply(impulseVec);
                api.current.applyImpulse(impulse, true);
            }
        } catch (_e) {}
    });

    const activeScale = isHighlighted ? scale : scale * 0.8;

    return (
        <RigidBody
            linearDamping={0.85}
            angularDamping={0.15}
            friction={0.2}
            position={spawnPos || [r(10), r(6) - 2, r(6) - 2]}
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
                scale={activeScale}
                geometry={sphereGeometry}
            >
                <meshPhysicalMaterial
                    color={sphereColor}
                    metalness={0.05}
                    roughness={0.4}
                    clearcoat={isHighlighted ? 0.3 : 0.1}
                    clearcoatRoughness={0.15}
                />
            </mesh>

            <Text
                position={[0, 0, activeScale + 0.05]}
                fontSize={text.length > 11 ? 0.15 : text.length > 8 ? 0.18 : 0.21}
                maxWidth={scale * 1.5}
                textAlign="center"
                color={textColor}
                anchorX="center"
                anchorY="middle"
                fontWeight={800}
                letterSpacing={0.06}
            >
                {text}
            </Text>
        </RigidBody>
    );
}

function Pointer({ vec = new THREE.Vector3(), targetVec = new THREE.Vector3(), isActive }) {
    const ref = useRef(null);

    useFrame(({ pointer, viewport }) => {
        if (!isActive) return;
        try {
            targetVec.set(
                (pointer.x * viewport.width) / 2,
                (pointer.y * viewport.height) / 2,
                0
            );
            vec.lerp(targetVec, 0.2);
            ref.current?.setNextKinematicTranslation(vec);
        } catch (_e) {}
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

function ResponsiveSpheres({ activeCategory, isActive }) {
    const viewport = useThree((state) => state.viewport);
    const isNarrow = viewport.width < 8;
    const scaleFactor = isNarrow ? 0.56 : 1;
    const centerY = isNarrow ? -2.1 : -1.0;

    const spawnPositions = useMemo(
        () =>
            spheres.map((_, idx) => {
                const spreadX = isNarrow ? 3.2 : 10;
                const spreadY = isNarrow ? 4.2 : 6;
                const offsetX = ((idx % 5) - 2) * (spreadX / 3);
                const offsetY = centerY - 1.4 + ((idx % 4) - 1.5) * (spreadY / 3);
                const offsetZ = ((idx % 3) - 1) * 1.6;
                return [offsetX, offsetY, offsetZ];
            }),
        [isNarrow, centerY]
    );

    return spheres.map((props, idx) => (
        <SphereGeo
            key={props.text}
            {...props}
            scale={props.scale * scaleFactor}
            spawnPos={spawnPositions[idx]}
            centerY={centerY}
            activeCategory={activeCategory}
            isActive={isActive}
        />
    ));
}

const TechStackSection = () => {
    const [isActive, setIsActive] = useState(false);
    const [activeCategory, setActiveCategory] = useState("all");
    const sectionRef = useRef(null);

    const selectedCategoryObj = useMemo(
        () => TECH_CATEGORIES.find((cat) => cat.id === activeCategory) || null,
        [activeCategory]
    );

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
        <section id="tech" ref={sectionRef} className="w-full h-screen min-h-[760px] relative overflow-hidden bg-white z-20 border-t border-black/10">

            {/* Matched Abstract Ambient Elements - Inverted to Black over White */}
            <div className="absolute top-[30%] left-[10%] w-[350px] h-[350px] rounded-full mix-blend-multiply opacity-20 blur-3xl pointer-events-none z-0 transform-gpu" style={{ background: 'radial-gradient(circle, #000000 0%, #222222 40%, transparent 70%)' }}></div>
            <div className="absolute bottom-[20%] right-[5%] w-[450px] h-[450px] rounded-full mix-blend-multiply opacity-10 blur-3xl pointer-events-none z-0 transform-gpu" style={{ background: 'radial-gradient(circle, #000000 0%, #111111 40%, transparent 70%)' }}></div>
            <div className="absolute top-[15%] right-[20%] w-24 h-48 rounded-full border border-black/10 shadow-[0_0_30px_rgba(0,0,0,0.05)] bg-gradient-to-b from-transparent to-black/5 backdrop-blur-[2px] pointer-events-none opacity-40 z-0"></div>

            {/* Header + Clear 8-Category Bar */}
            <div className="absolute inset-x-0 top-20 sm:top-24 z-20 flex flex-col items-center px-4 sm:px-8 pointer-events-none">
                <div className="text-[#0C0C0C]/70 uppercase tracking-[0.3em] text-[10px] sm:text-xs font-bold mb-2">
                    Our Technology
                </div>
                <h2 className="text-[#0C0C0C] font-sans font-black tracking-tight text-[clamp(2rem,4.5vw,68px)] text-center leading-none max-w-full">
                    Tools that build worlds.
                </h2>

                {/* Interactive 8-Category Filter Pills - Symmetrical Balanced Layout */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-6xl pointer-events-auto">
                    <button
                        type="button"
                        onClick={() => setActiveCategory("all")}
                        className={`px-3 py-1.5 rounded-full text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider cursor-pointer transition-all whitespace-nowrap ${
                            activeCategory === "all"
                                ? "bg-[#0C0C0C] text-white shadow-sm"
                                : "bg-white/85 backdrop-blur-md text-[#0C0C0C]/70 border border-black/10 hover:border-black/30 hover:text-[#0C0C0C]"
                        }`}
                    >
                        All ({spheres.length})
                    </button>

                    {TECH_CATEGORIES.map((category) => {
                        const isSelected = activeCategory === category.id;
                        return (
                            <button
                                key={category.id}
                                type="button"
                                onClick={() => setActiveCategory(category.id)}
                                className={`px-3 py-1.5 rounded-full text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider cursor-pointer transition-all flex items-center gap-1.5 whitespace-nowrap ${
                                    isSelected
                                        ? "bg-[#0C0C0C] text-white shadow-sm"
                                        : "bg-white/85 backdrop-blur-md text-[#0C0C0C]/75 border border-black/10 hover:border-[#B600A8]/50 hover:text-[#0C0C0C]"
                                }`}
                            >
                                <span
                                    className="w-2 h-2 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: category.accent }}
                                />
                                <span>{category.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Selected Category Chips */}
                {selectedCategoryObj && (
                    <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 max-w-3xl bg-white/95 border border-black/10 rounded-2xl px-4 py-2 shadow-sm pointer-events-auto">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#0C0C0C]/55 mr-1">
                            {selectedCategoryObj.label}:
                        </span>
                        {selectedCategoryObj.items.map((tech) => (
                            <span
                                key={tech.name}
                                className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#0C0C0C] text-white"
                            >
                                {tech.name}
                            </span>
                        ))}
                    </div>
                )}
            </div>

            <Canvas
                dpr={[1, 1.5]}
                resize={{ scroll: false, debounce: { scroll: 50, resize: 100 } }}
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

                    <Physics paused={!isActive} gravity={[0, 0.3, 0]}> {/* Paused off-screen to prevent lag */}
                        <Pointer isActive={isActive} />
                        <ResponsiveSpheres activeCategory={activeCategory} isActive={isActive} />
                    </Physics>
                </React.Suspense>
            </Canvas>
        </section>
    );
};

export default TechStackSection;
