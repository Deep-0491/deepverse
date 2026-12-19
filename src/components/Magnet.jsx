import React, { useRef, useEffect } from 'react';

export const Magnet = ({
    children,
    padding = 150,
    strength = 3,
    activeTransition = "transform 0.3s ease-out",
    inactiveTransition = "transform 0.6s ease-in-out",
    className = ""
}) => {
    const ref = useRef(null);

    useEffect(() => {
        let rafId = null;
        let isVisible = true;

        const observer = new IntersectionObserver(
            ([entry]) => {
                isVisible = entry.isIntersecting;
                if (!isVisible && ref.current) {
                    ref.current.style.transition = inactiveTransition;
                    ref.current.style.transform = 'translate3d(0px, 0px, 0)';
                }
            },
            { threshold: 0 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        const handleMouseMove = (e) => {
            if (!isVisible) return;
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                if (!ref.current || !isVisible) return;
                const { left, top, width, height } = ref.current.getBoundingClientRect();
                const centerX = left + width / 2;
                const centerY = top + height / 2;
                const distanceX = e.clientX - centerX;
                const distanceY = e.clientY - centerY;

                if (Math.abs(distanceX) < width / 2 + padding && Math.abs(distanceY) < height / 2 + padding) {
                    ref.current.style.transition = activeTransition;
                    ref.current.style.transform = `translate3d(${distanceX / strength}px, ${distanceY / strength}px, 0)`;
                } else {
                    ref.current.style.transition = inactiveTransition;
                    ref.current.style.transform = 'translate3d(0px, 0px, 0)';
                }
            });
        };

        window.addEventListener("mousemove", handleMouseMove, { passive: true });
        return () => {
            observer.disconnect();
            window.removeEventListener("mousemove", handleMouseMove);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [padding, strength, activeTransition, inactiveTransition]);

    const handleMouseLeave = () => {
        if (!ref.current) return;
        ref.current.style.transition = inactiveTransition;
        ref.current.style.transform = 'translate3d(0px, 0px, 0)';
    };

    return (
        <div
            ref={ref}
            onMouseLeave={handleMouseLeave}
            className={className}
            style={{
                transform: 'translate3d(0px, 0px, 0)',
                transition: inactiveTransition,
                willChange: 'transform'
            }}
        >
            {children}
        </div>
    );
};
