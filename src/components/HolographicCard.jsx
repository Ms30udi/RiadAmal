import React, { useRef } from 'react';

const HolographicCard = ({ title, description, icon }) => {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const card = cardRef.current;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
        card.style.setProperty('--bg-x', `${(x / rect.width) * 100}%`);
        card.style.setProperty('--bg-y', `${(y / rect.height) * 100}%`);
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = () => {
        if (!cardRef.current) return;
        const card = cardRef.current;
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        card.style.setProperty('--x', `50%`);
        card.style.setProperty('--y', `50%`);
        card.style.setProperty('--bg-x', '50%');
        card.style.setProperty('--bg-y', '50%');
    };

    return (
        <div 
            className="holographic-card relative overflow-hidden rounded-2xl p-8 transition-all duration-300" 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                background: 'linear-gradient(135deg, rgba(145, 98, 100, 0.1) 0%, rgba(145, 98, 100, 0.05) 100%)',
                border: '1px solid rgba(145, 98, 100, 0.2)',
                '--x': '50%',
                '--y': '50%',
                '--bg-x': '50%',
                '--bg-y': '50%'
            }}
        >
            {/* Holographic glow effect */}
            <div 
                className="holo-glow absolute inset-0 opacity-0 transition-opacity duration-300 pointer-events-none"
                style={{
                    background: `radial-gradient(circle 200px at var(--bg-x) var(--bg-y), rgba(145, 98, 100, 0.3), transparent 40%)`
                }}
            ></div>

            {/* Content */}
            <div className="relative z-10">
                {/* Icon */}
                <div className="w-16 h-16 bg-[#916264] rounded-full flex items-center justify-center mb-6 transition-transform duration-300 hover:scale-110">
                    {icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">
                    {title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                    {description}
                </p>
            </div>

            <style jsx>{`
                .holographic-card:hover .holo-glow {
                    opacity: 1;
                }
            `}</style>
        </div>
    );
};

export default HolographicCard;
