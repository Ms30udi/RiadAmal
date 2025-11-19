import React, { useState, useRef } from 'react';
import StickyGallery from '../components/StickyGallery';

const Gallery = () => {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Your gallery images
  const galleryImages = [
    '/assets/photos/gallery/pic2.jpg',
    '/assets/photos/gallery/pic9.jpg',
    '/assets/photos/gallery/pic4.jpg',
    '/assets/photos/gallery/pic5.jpg',
    '/assets/photos/gallery/pic6.jpg',
    '/assets/photos/gallery/pic7.jpg',
    '/assets/photos/gallery/pic8.jpg',
    '/assets/photos/gallery/pic8.jpg',
    '/assets/photos/gallery/pic9.jpg',
    '/assets/photos/gallery/pic10.jpg',
    '/assets/photos/gallery/pic11.jpg',
    '/assets/photos/gallery/pic12.jpg',
    '/assets/photos/gallery/pic12.jpg',
  ];

  // Carousel images for the horizontal scroll section
  const carouselImages = [
    { image: '/assets/photos/section2pic1.jpg', text: 'Rooftop Terrace' },
    { image: '/assets/photos/section2pic2.jpg', text: 'Rooftop Terrace' },
    { image: '/assets/photos/section2pic3.jpg', text: 'Moroccan Tea' },
    { image: '/assets/photos/section2pic4.jpg', text: 'Rooftop Terrace' },
    { image: '/assets/photos/heropic2.jpg', text: 'Traditional Patio' },
    { image: '/assets/photos/pic1.jpg', text: 'Traditional Patio' },
    { image: '/assets/photos/gallery/GalleryImage.png', text: 'Moroccan Tea' },
  ];

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div className="min-h-screen bg-[#F9F5F2]">
      {/* Hero Section */}
      <section 
        className="relative w-full h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(/assets/photos/gallery/GalleryImage.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Gallery
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 max-w-2xl mx-auto">
            Explore the beauty of Riad Amal
          </p>
        </div>
      </section>

      {/* Horizontal Scrolling Carousel */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-[#2C3E50] mb-4 text-center">
            Highlights
          </h2>
          <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
            Drag to explore our collection
          </p>

          {/* Scroll Indicator */}
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="flex items-center gap-2 text-[#916264] animate-bounce">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              <span className="text-sm font-medium">Glissez horizontalement</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing select-none pb-8"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {carouselImages.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 sm:w-[280px] sm:h-[320px] md:w-[360px] md:h-[420px] lg:w-[400px] lg:h-[500px] relative group rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.text}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="text-white text-2xl font-bold">{item.text}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Instagram Button */}
          <div className="flex justify-center mt-12">
            <a
              href="https://www.instagram.com/riadamal" // Replace with your actual Instagram link
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-[#f09433] via-[#e6683c] to-[#dc2743] text-white px-8 py-4 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              Voir sur Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Sticky Gallery Section */}
      <StickyGallery images={galleryImages} />

      {/* Additional Info Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-[#2C3E50] mb-6">
            Experience Riad Amal
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            Every corner of Riad Amal tells a story. From the intricate zellige tilework to the tranquil courtyard, discover the timeless beauty of traditional Moroccan architecture combined with modern luxury.
          </p>
          <a 
            href="/contact" 
            className="inline-block bg-[#916264] text-white px-8 py-4 rounded-lg hover:bg-[#7a5254] transition-colors duration-300 font-medium uppercase tracking-wide"
          >
            Book Your Stay
          </a>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
