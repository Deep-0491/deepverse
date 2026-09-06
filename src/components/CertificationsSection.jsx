import React from 'react';

const CertificationsSection = () => {
    return (
        <div className="w-full min-h-screen bg-[#0C0C0C] text-[#D7E2EA] flex flex-col items-center justify-center relative z-40">
            <div className="uppercase tracking-widest text-[#D7E2EA]/50 text-xs font-bold mb-4">
                Knowledge & Accolades
            </div>
            <h2 className="text-[clamp(3rem,6vw,90px)] font-sans font-medium tracking-tight">
                Certifications
            </h2>
            <p className="mt-4 text-[#D7E2EA]/60 max-w-lg text-center">
                A structured grid or carousel of recognized achievements will populate this space.
            </p>
        </div>
    );
};

export default CertificationsSection;
