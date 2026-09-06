import React, { useMemo } from 'react';

export const GlitchText = ({ text, className = "" }) => {
    // Generate static binary scrambles once on mount
    const scrambles = useMemo(() => {
        const gen = () => text.split('').map(c => c === ' ' ? ' ' : (Math.random() > 0.5 ? '0' : '1')).join('');
        return {
            s1: gen(),
            s2: gen(),
            s3: gen(),
            s4: gen()
        };
    }, [text]);

    return (
        <span
            className={`css-glitch-text ${className}`}
            data-text={text}
            data-s1={scrambles.s1}
            data-s2={scrambles.s2}
            data-s3={scrambles.s3}
            data-s4={scrambles.s4}
        >
            <span className="original-text">{text}</span>

            <style>
                {`
                .css-glitch-text {
                    display: inline-block;
                    position: relative;
                    color: white;
                    cursor: none;
                    white-space: nowrap;
                }
                
                /* This pseudo-element overlays the original text exactly */
                .css-glitch-text::before {
                    content: attr(data-s1);
                    position: absolute;
                    top: 0; 
                    left: 0;
                    width: 100%; 
                    height: 100%;
                    white-space: nowrap;
                    opacity: 0;
                    pointer-events: none;
                }

                /* On hover: hide normal text (opacity only, layout remains intact!) */
                .css-glitch-text:hover .original-text {
                    opacity: 0; 
                }

                /* Show and animate the binary pseudo-element */
                .css-glitch-text:hover::before {
                    opacity: 1; 
                    animation: bin-css-scramble 0.3s steps(1) infinite, pure-jiggle 0.1s infinite;
                }

                @keyframes bin-css-scramble {
                    0%   { content: attr(data-s1); }
                    25%  { content: attr(data-s3); }
                    50%  { content: attr(data-s2); }
                    75%  { content: attr(data-s4); }
                    100% { content: attr(data-s1); }
                }

                @keyframes pure-jiggle {
                    0% { transform: translate(0, 0); }
                    20% { transform: translate(-2px, 1px); }
                    40% { transform: translate(1px, -2px); }
                    60% { transform: translate(2px, 2px); }
                    80% { transform: translate(-1px, -1px); }
                    100% { transform: translate(0, 0); }
                }
                `}
            </style>
        </span>
    );
};
