import React, { useState, useEffect } from 'react';
import AnimatedTestimonials from '../components/AnimatedTestimonials';

const Home = () => {
    const [currentImage, setCurrentImage] = useState(0);
    const [showAllRooms, setShowAllRooms] = useState(false);

    const images = [
        '/assets/photos/heropic1.avif',
        '/assets/photos/heropic2.jpg'
    ];

    const rooms = [
        {
            id: 1,
            name: "IMESOUAN ROOM",
            guests: "1-16 Guests",
            surface: "485 m²",
            price: "From 970 £",
            image: "/assets/photos/chambre1.jpeg"
        },
        {
            id: 2,
            name: "CASA ROOM",
            guests: "2 Guests",
            surface: "25 m²",
            price: "From 160 £",
            image: "/assets/photos/chambre2.jpg"
        },
        {
            id: 3,
            name: "TANGER ROOM",
            guests: "2 Guests",
            surface: "26 m²",
            price: "From 160 £",
            image: "/assets/photos/chambre3.jpg"
        },
        {
            id: 4,
            name: "AGAFAY SUITE",
            guests: "2 Guests",
            surface: "30 m²",
            price: "From 180 £",
            image: "/assets/photos/chambre4.jpg"
        },
        {
            id: 5,
            name: "TAGHAZOUT ROOM",
            guests: "2 Guests",
            surface: "28 m²",
            price: "From 170 £",
            image: "/assets/photos/chambre5.jpg"
        },
        {
            id: 6,
            name: "ESSAOUIRA SUITE",
            guests: "2 Guests",
            surface: "32 m²",
            price: "From 190 £",
            image: "/assets/photos/chambre6.webp"
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 8000);

        return () => clearInterval(timer);
    }, [images.length]);

    const displayedRooms = showAllRooms ? rooms : rooms.slice(0, 3);

    return (
        <div className="min-h-screen">
            {/* Hero Section with Slideshow */}
            <section className="relative w-full h-screen overflow-hidden">
                <div className="absolute inset-0 z-0">
                    {images.map((image, index) => (
                        <img
                            key={index}
                            src={image}
                            alt={`Hero ${index + 1}`}
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 
                                ${index === currentImage ? 'opacity-100' : 'opacity-0'}`}
                        />
                    ))}
                </div>
                <div className="absolute inset-0 bg-black/50 z-10"></div>
                <div className="absolute inset-0 flex items-center justify-center z-20">
                    <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold text-center px-4 max-w-4xl">
                        Experience Authentic Flavors in Every Bite
                    </h1>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-12 md:py-16 lg:py-20 px-4 md:px-6 bg-[#F9F5F2]">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                        {/* Images left */}
                        <div className="relative h-[420px] md:h-[520px] lg:h-[700px]">
                            <div className="absolute top-0 left-0 lg:w-[52%] lg:h-[62%] md:w-1/2 md:h-1/2 w-11/12 mx-auto z-10">
                                <img
                                    src="/assets/photos/section2pic4.jpg"
                                    alt="Riad Amal dinner"
                                    className="w-full h-full object-cover rounded-2xl shadow-2xl"
                                />
                            </div>
                            <div className="absolute top-8 right-0 lg:w-[52%] lg:h-[48%] md:w-1/2 md:h-1/2 w-11/12 mx-auto z-20">
                                <img
                                    src="/assets/photos/section2pic3.jpg"
                                    alt="Riad Amal rooftop"
                                    className="w-full h-full object-cover rounded-2xl shadow-2xl"
                                />
                            </div>
                            <div className="absolute lg:bottom-20 lg:right-40 md:bottom-12 md:right-6 bottom-8 right-4 lg:w-[46%] lg:h-[40%] md:w-1/2 md:h-1/3 w-10/12 mx-auto z-30">
                                <img
                                    src="/assets/photos/section2pic2.jpg"
                                    alt="Riad Amal tea"
                                    className="w-full h-full object-cover rounded-2xl shadow-2xl"
                                />
                            </div>
                        </div>
                        {/* Text right */}
                        <div className="space-y-6">
                            <p className="text-[#916264] text-sm uppercase tracking-widest font-medium">
                                RIAD AMAL
                            </p>
                            <h2 className="text-5xl lg:text-6xl font-bold text-[#2C3E50]">WELCOME</h2>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                RIAD AMAL IS A CHARMING BOUTIQUE HOTEL WITH 8 PRIVATE ROOMS LOCATED IN THE HEART OF MARRAKECH'S MEDINA. LET YOURSELF BE GUIDED BY THE FRESH BREEZE THROUGH THE TRADITIONAL PATIO. YOU WILL BE ENVELOPED BY ITS LUMINOUS AND CALM ATMOSPHERE WHERE ONLY THE CHIRPING OF BIRDS DISTURBS THE SILENCE. THROUGHOUT YOUR STAY IN THE OCHRE CITY, RIAD AMAL WILL BE YOUR HAVEN OF PEACE, A COCOON OUT OF TIME PRESERVED FROM THE HUSTLE AND BUSTLE OF THE MEDINA.
                            </p>
                            <a href='/about'>
                            <button className="bg-[#916264] text-white px-10 py-4 rounded-lg hover:bg-[#7a5254] transition-colors duration-300 font-medium uppercase tracking-wide mt-4 cursor-pointer">
                                WHO ARE WE?
                            </button></a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Rooms Section */}
            <section id="rooms" className="py-12 md:py-16 lg:py-20 px-4 md:px-6 bg-[#F9F5F2]">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-16 text-gray-900">Our Rooms</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {displayedRooms.map((room) => (
                            <div
                                key={room.id}
                                className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
                            >
                                <div className="relative h-[300px] sm:h-[320px] md:h-[380px] lg:h-[400px]">
                                    <img
                                        src={room.image}
                                        alt={room.name}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                                    {/* Room Badge */}
                                    <div className="absolute top-6 left-6 bg-black/80 text-white px-6 py-2 text-sm font-medium uppercase tracking-wider">
                                        {room.name}
                                    </div>
                                    {/* Room Details at Bottom */}
                                    <div className="absolute bottom-6 left-6 right-6 text-white">
                                        <div className="flex items-center justify-between text-sm mb-4">
                                            <div className="flex items-center gap-2">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                                    />
                                                </svg>
                                                <span>{room.guests}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                                                    />
                                                </svg>
                                                <span>{room.surface}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                                <span className="font-semibold">{room.price}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Show More Button */}
                    <div className="flex justify-center mt-12">
                        <button
                            onClick={() => setShowAllRooms(!showAllRooms)}
                            className="bg-[#916264] text-white px-10 py-4 rounded-lg hover:bg-[#7a5254] transition-colors duration-300 font-medium uppercase tracking-wide mt-4 cursor-pointer"
                        >
                            {showAllRooms ? 'SHOW LESS' : 'MORE ROOMS'}
                        </button>
                    </div>
                </div>
            </section>

            {/* Reviews Section with Animated Testimonials */}
            <section id="reviews" className="py-12 md:py-16 lg:py-20 px-4 md:px-6 bg-[#F9F5F2]">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-5xl lg:text-6xl font-bold text-[#2C3E50] mb-4 text-center">
                        What Our Guests Say
                    </h2>
                    <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto text-lg">
                        Discover the experiences of travelers who have stayed at Riad Amal
                    </p>
                    <AnimatedTestimonials
                        testimonials={[
                            {
                                quote: "An absolutely magical experience! The riad exceeded all our expectations. The traditional architecture combined with modern amenities. ",
                                name: "James Chen",
                                designation: "London, UK",
                                src: "/assets/photos/review1.avif"
                            },
                            {
                                quote: "The perfect oasis in the medina! Our room was beautifully decorated with authentic Moroccan touches. The rooftop terrace offers stunning views.",
                                name: "Michael Rodriguez",
                                designation: "Barcelona, Spain",
                                src: "/assets/photos/review2.avif"
                            },
                            {
                                quote: "A hidden gem! The hospitality was exceptional, and the attention to detail was remarkable. The traditional patio is so peaceful",
                                name: "Emma Laurent",
                                designation: "Paris, France",
                                src: "/assets/photos/review3.avif"
                            },
                            {
                                quote: "Staying at Riad Amal was the highlight of our Morocco trip. The authentic atmosphere, combined with luxurious comfort, made it an unforgettable experience.",
                                name: "Sarah Wilson",
                                designation: "New York, USA",
                                src: "/assets/photos/review4.webp"
                            },
                        ]}
                        autoplay={true}
                    />
                </div>
            </section>
        </div>
    );
};

export default Home;
