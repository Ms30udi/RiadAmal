import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-[#916264] text-white">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
                <div className="grid md:grid-cols-4 gap-8">

                    {/* Logo Section */}
                    <div className="md:col-span-1 flex flex-col items-center md:items-start">
                        <img
                            src="/assets/logo/newlogo1.png"
                            alt="Riad Amal Logo"
                            className="h-40 w-auto mb-4"
                        />

                    </div>

                    {/* Quick Links */}
                    <div className="text-center md:text-left">
                        <h3 className="text-lg font-semibold mb-4 text-[#F9F5F2]">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/about"
                                    className="text-white/80 hover:text-white transition-colors text-sm"
                                >
                                    About Us
                                </Link>

                            </li>
                            <li>
                                <a href="#rooms" className="text-white/80 hover:text-white transition-colors text-sm">
                                    Our Rooms
                                </a>
                            </li>
                            <li>
                                <a href="#reviews" className="text-white/80 hover:text-white transition-colors text-sm">
                                    Reviews
                                </a>
                            </li>
                            <li>
                                <Link
                                    to="/contact"
                                    className="text-white/80 hover:text-white transition-colors text-sm">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="text-center md:text-left">
                        <h3 className="text-lg font-semibold mb-4 text-[#F9F5F2]">Contact</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex flex-col items-center md:flex-row md:items-start gap-2 text-white/80">
                                <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span className="md:text-left text-center">Medina, Marrakech<br />Morocco</span>
                            </li>
                            <li className="flex flex-col items-center md:flex-row md:items-center gap-2 text-white/80">
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span className="md:text-left text-center">+212-524354658</span>
                            </li>
                            <li className="flex flex-col items-center md:flex-row md:items-center gap-2 text-white/80">
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <span className="md:text-left text-center">contact@riadamal.com</span>
                            </li>
                        </ul>
                    </div>


                    {/* Social Media */}
                    <div className="text-center md:text-left">
                        <h3 className="text-lg font-semibold mb-4 text-[#F9F5F2]">Follow Us</h3>
                        <div className="flex gap-4 justify-center md:justify-start">
                            {/* Facebook */}
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                            </a>

                            {/* Instagram */}
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                </svg>
                            </a>

                            {/* Twitter/X */}
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>

                            {/* TripAdvisor */}
                            <a
                                href="https://tripadvisor.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.353H0l1.963 2.135a5.997 5.997 0 0 0 4.04 10.43 5.976 5.976 0 0 0 4.075-1.6L12 19.705l1.922-2.09a5.972 5.972 0 0 0 4.072 1.598 6 6 0 0 0 4.039-10.429L24 6.647h-4.361a13.108 13.108 0 0 0-7.633-2.352zM5.997 17.413a4.2 4.2 0 1 1 .001-8.401 4.2 4.2 0 0 1-.001 8.401zm.003-6.562a2.362 2.362 0 1 0-.001 4.723 2.362 2.362 0 0 0 .001-4.723zm11.996 6.562a4.2 4.2 0 1 1 .002-8.402 4.2 4.2 0 0 1-.002 8.402zm.003-6.562a2.362 2.362 0 1 0-.001 4.723 2.362 2.362 0 0 0 .001-4.723z" />
                                </svg>
                            </a>
                        </div>

                        {/* Newsletter Signup (Optional) */}
                        <div className="mt-6">
                            <p className="text-sm text-[#F9F5F2] mb-2 text-center md:text-left">Subscribe to our newsletter</p>
                            <div className="flex gap-2 flex-col md:flex-row">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-white/30"
                                />
                                <button className="px-4 py-2 bg-white text-[#916264] rounded-lg hover:bg-[#F9F5F2] transition-colors text-sm font-medium">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Bottom Bar - Copyright */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
                    <div className="flex flex-col items-center md:flex-row md:justify-between gap-4 text-sm text-white/70 text-center md:text-left">
                        <p>
                            © {new Date().getFullYear()} Riad Amal. All rights reserved.
                        </p>
                        <p className="flex items-center gap-2">
                            Designed & Developed by
                            <a
                                href="https://bidayalab.vercel.app"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#F9F5F2] hover:text-white font-semibold transition-colors"
                            >
                                Bidayalab
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
