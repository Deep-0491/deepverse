import React, { useRef, useState } from 'react';

export const Magnet = ({ children, padding = 150, strength = 3, activeTransition = "transform 0.3s ease-out", inactiveTransition = "transform 0.6s ease-in-out", className = "" }) => {
    const ref = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isActive, setIsActive] = useState(false);

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        const centerX = left + width / 2;
        const centerY = top + height / 2;
        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;

        if (Math.abs(distanceX) < width / 2 + padding && Math.abs(distanceY) < height / 2 + padding) {
            setIsActive(true);
            setPosition({ x: distanceX / strength, y: distanceY / strength });
        } else {
            setIsActive(false);
            setPosition({ x: 0, y: 0 });
        }
    };

    const handleMouseLeave = () => {
        setIsActive(false);
        setPosition({ x: 0, y: 0 });
    };

    React.useEffect(() => {
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div
            ref={ref}
            onMouseLeave={handleMouseLeave}
            className={className}
            style={{
                transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
                transition: isActive ? activeTransition : inactiveTransition,
                willChange: 'transform'
            }}
        >
            {children}
        </div>
    );
};
