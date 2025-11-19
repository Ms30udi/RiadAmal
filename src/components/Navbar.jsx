import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show background only after scrolling past the hero section height
            if (window.scrollY > window.innerHeight) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-[9999] px-4 md:px-6 py-3 md:py-2 transition-all duration-300 ${
                isScrolled ? 'bg-[#916264] shadow-md' : 'bg-transparent'
            }`}
        >
            <div className="max-w-5xl mx-auto flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2">
                    <img src="/assets/logo/newlogo1.png" alt="Riad Amal"  className="h-15 w-15 md:h-20 md:w-20 drop-shadow-lg"  />
                </Link>

                {/* Desktop menu */}
                <div className="hidden md:flex items-center gap-6 md:gap-10">
                    <Link to="/" className="text-white hover:text-[#F9F5F2] text-lg font-medium drop-shadow-lg transition-all">Home</Link>
                    <Link to="/about" className="text-white hover:text-[#F9F5F2] text-lg font-medium drop-shadow-lg transition-all">About</Link>
                    <Link to="/services" className="text-white hover:text-[#F9F5F2] text-lg font-medium drop-shadow-lg transition-all">Services</Link>
                    <Link to="/gallery" className="text-white hover:text-[#F9F5F2] text-lg font-medium drop-shadow-lg transition-all">Gallery</Link>
                    <Link to="/contact" className="text-white hover:text-[#F9F5F2] text-lg font-medium drop-shadow-lg transition-all">Contact</Link>
                </div>

                {/* Mobile menu button */}
                <button
                    className="md:hidden text-white"
                    aria-label="Toggle menu"
                    onClick={() => setMenuOpen((s) => !s)}
                >
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {menuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile menu panel */}
            {menuOpen && (
                <div className={`md:hidden mt-2 px-4 pb-4 ${isScrolled ? 'bg-[#916264]' : 'bg-transparent'}`}>
                    <div className="flex flex-col gap-3">
                        <Link to="/" onClick={() => setMenuOpen(false)} className="text-white text-base font-medium">Home</Link>
                        <Link to="/about" onClick={() => setMenuOpen(false)} className="text-white text-base font-medium">About</Link>
                        <Link to="/services" onClick={() => setMenuOpen(false)} className="text-white text-base font-medium">Services</Link>
                        <Link to="/gallery" onClick={() => setMenuOpen(false)} className="text-white text-base font-medium">Gallery</Link>
                        <Link to="/contact" onClick={() => setMenuOpen(false)} className="text-white text-base font-medium">Contact</Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
