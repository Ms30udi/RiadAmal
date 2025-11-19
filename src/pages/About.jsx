import React from 'react';
import HolographicCard from '../components/HolographicCard';

const About = () => {
  const values = [
    {
      title: "Authenticity",
      description: "We preserve and celebrate the rich cultural heritage of Morocco in every detail of our riad.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
      )
    },
    {
      title: "Hospitality",
      description: "Moroccan hospitality is legendary, and we strive to exceed expectations with personalized service.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      title: "Excellence",
      description: "From our rooms to our service, we maintain the highest standards of quality and comfort.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative w-full h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(/assets/photos/aboutImage.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
        
        {/* Hero Content */}
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            About Us
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 max-w-2xl mx-auto">
            Discover the story behind Riad Amal
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-[#2C3E50] mb-16 text-center">Our Story</h2>
          
          {/* Part 1 - Text Left, Image Right */}
          <div className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center mb-20">
            {/* Text Content */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-[#916264]">A Journey Through Time</h3>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                <p>
                  Nestled in the heart of Marrakech's ancient medina, Riad Amal has been welcoming travelers from around the world since 2010. Our story began when a group of passionate hoteliers fell in love with this historic property and envisioned creating a sanctuary that honors Moroccan traditions while providing world-class hospitality.
                </p>
                <p>
                  The riad itself dates back to the 18th century and was once home to a wealthy merchant family. Through careful restoration, we've preserved the intricate zellige tilework, hand-carved cedar ceilings, and traditional courtyard layout that make this building a masterpiece of Moroccan architecture.
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="relative h-[300px] md:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/assets/photos/section2pic2.jpg" 
                alt="Riad Amal History"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Part 2 - Image Left, Text Right */}
          <div className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center">
            <div className="relative h-[300px] md:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl order-2 lg:order-1">
              <img 
                src="/assets/photos/section2pic3.jpg" 
                alt="Modern Riad Amal"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Text Content */}
            <div className="space-y-6 order-1 lg:order-2">
              <h3 className="text-3xl font-bold text-[#916264]">Today & Tomorrow</h3>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                <p>
                  Today, Riad Amal stands as a testament to our commitment to authenticity and excellence. Each of our 8 rooms has been individually designed to reflect different aspects of Moroccan culture, while our rooftop terrace offers breathtaking views of the medina and the Atlas Mountains beyond.
                </p>
                <p>
                  We continue to evolve while staying true to our roots, ensuring that every guest experiences the perfect blend of traditional Moroccan hospitality and modern comfort. Our mission is to create memories that last a lifetime, one guest at a time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section with Holographic Cards */}
      <section className="py-20 px-6 bg-[#F9F5F2]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-[#2C3E50] mb-12 text-center">Our Values</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <HolographicCard
                key={index}
                title={value.title}
                description={value.description}
                icon={value.icon}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;


