import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor = () => {
    // Smoother spring tracking using Framer Motion's useSpring
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    // Spring physics for the trailing fluid wave
    const springConfig = { damping: 25, stiffness: 120, mass: 0.5 };
    const waveX = useSpring(cursorX, springConfig);
    const waveY = useSpring(cursorY, springConfig);

    const [angle, setAngle] = useState(0);

    useEffect(() => {
        let lastX = -100;
        let lastY = -100;

        const updateMousePosition = (e) => {
            const dx = e.clientX - lastX;
            const dy = e.clientY - lastY;

            // If mouse moved enough, rotate the pointer towards movement direction
            if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
                const newAngle = Math.atan2(dy, dx) * (180 / Math.PI);
                setAngle(newAngle);
            }

            cursorX.set(e.clientX);
            cursorY.set(e.clientY);

            lastX = e.clientX;
            lastY = e.clientY;
        };

        window.addEventListener('mousemove', updateMousePosition);
        return () => window.removeEventListener('mousemove', updateMousePosition);
    }, [cursorX, cursorY]);

    return (
        <>
            <style>
                {`
                body {
                    cursor: none !important;
                }
                .wave-trail {
                    pointer-events: none;
                    position: fixed;
                    top: -50px; left: -50px; /* Offset by half width/height */
                    width: 100px; height: 100px;
                    background: linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%);
                    border-radius: 50%;
                    filter: blur(20px);
                    opacity: 0.6;
                    z-index: 9998;
                    mix-blend-mode: screen;
                }
                .nex-pointer {
                    pointer-events: none;
                    position: fixed;
                    top: -15px; left: -15px; /* Offset by half width/height */
                    width: 30px; height: 30px;
                    z-index: 9999;
                    /* Default rotation if not moving */
                }
                `}
            </style>

            {/* The Fluid Mixing Wave Trail */}
            <motion.div
                className="wave-trail hidden lg:block"
                style={{
                    x: waveX,
                    y: waveY
                }}
            />

            {/* The NexStudio-style SVG Arrow colored with user's gradient */}
            <motion.div
                className="nex-pointer hidden lg:block"
                style={{
                    x: cursorX,
                    y: cursorY,
                }}
                animate={{ rotate: angle }}
                transition={{ type: "tween", ease: "linear", duration: 0.1 }}
            >
                <svg width="30" height="30" viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="cursorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="7%" stopColor="#18011F" />
                            <stop offset="37%" stopColor="#B600A8" />
                            <stop offset="72%" stopColor="#7621B0" />
                            <stop offset="100%" stopColor="#BE4C00" />
                        </linearGradient>
                    </defs>
                    <path d="M530 225C555 237 555 263 530 275L112 475C76 492 40 462 50 423L181 269C190 258 190 242 181 231L50 77C40 38 76 8 112 25L530 225Z"
                        fill="url(#cursorGrad)"
                        stroke="white"
                        strokeWidth="15"
                    />
                </svg>
            </motion.div>
        </>
    );
};
