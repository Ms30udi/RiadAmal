import React from 'react';

const Services = () => {
    const services = [
        {
            title: "La Piscine",
            description: "Havre de paix sur, nos hôtes résidents peuvent profiter de la piscine en zelliges avec ses matelas, mais aussi du patio et de sa fraîcheur et du coin salon, offrant une invitation ouverte à la paresse.",
            image: "/assets/photos/serviceagafay.jpg"
        },
        {
            title: "Restaurant & Bar",
            description: "Savourez une cuisine marocaine authentique préparée avec des ingrédients frais locaux. Notre chef vous propose des plats traditionnels et modernes dans une ambiance chaleureuse.",
            image: "/assets/photos/servicehamam.jpg"
        },
        {
            title: "Spa & Hammam",
            description: "Détendez-vous dans notre spa traditionnel marocain. Profitez de massages relaxants, de soins du visage et de notre hammam authentique pour une expérience de bien-être complète.",
            image: "/assets/photos/serviceparachute.webp"
        },
        {
            title: "Terrasse sur le toit",
            description: "Cette zone de 220m² offre une vue à couper le souffle sur la médina et la Koutoubia, la Medersa Ben Youssef et l'Atlas enneigé. Notre vaste solarium équipé de serviettes et chapeaux vous donnera la possibilité de vous détendre.",
            image: "/assets/photos/serviceterasse.jpg"
        },
        {
            title: "Excursions & Tours",
            description: "Découvrez les merveilles de Marrakech et ses environs avec nos excursions guidées. Souks, palais, désert, montagnes - nous organisons tout pour vous.",
            image: "/assets/photos/serviceagafay.jpg"
        },
        {
            title: "Transfert Aéroport",
            description: "Service de navette privée disponible 24/7 depuis et vers l'aéroport de Marrakech. Voyage confortable et sécurisé pour commencer votre séjour en toute sérénité.",
            image: "/assets/photos/servicetransport.jpg"
        }
    ];

    const installations = [
        {
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
            ),
            title: "Lit supplémentaire",
            description: "Vous pouvez demander un lit d'appoint dans certaines chambres du riad. Nous facturons 30€ par nuit."
        },
        {
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
            ),
            title: "Climatisation",
            description: "Un climatiseur convertible est disponible dans toutes les pièces du riad."
        },
        {
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
            ),
            title: "Coffre-fort",
            description: "Un coffre-fort pour mettre tous vos objets de valeur est disponible dans toutes les chambres du riad."
        },
        {
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            ),
            title: "Serviettes",
            description: "Des serviettes propres sont fournies par le riad pour la douche et la piscine."
        },
        {
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
            ),
            title: "Produits de bain",
            description: "Les produits de bain sont offerts par le riad."
        },
        {
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            title: "Sèche-cheveux",
            description: "Certaines chambres ont un sèche-cheveux dans leur salle de bain."
        }
    ];

    return (
        <div className="min-h-screen bg-[#FAFAFA]">
            {/* Hero Section */}
            <section
                className="relative w-full h-screen flex items-center justify-center overflow-hidden"
                style={{
                    backgroundImage: 'url(/assets/photos/serviceterasse1.jpeg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                        Our Services
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 max-w-2xl mx-auto">
                        Experience the finest hospitality and amenities
                    </p>
                </div>
            </section>

            {/* Services Sections - No spacing between */}
            <div className="bg-[#FAFAFA]">
                {services.map((service, index) => (
                    <section key={index} className="px-0 py-5">
                        <div className="max-w-5xl mx-auto">
                            <div className={`grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center ${index % 2 === 1 ? '' : ''}`}>

                                {/* Text Content */}
                                <div className={`${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                                    <h2 className="text-3xl lg:text-4xl font-normal text-black mb-6" style={{ fontWeight: 400 }}>
                                        {service.title}
                                    </h2>
                                    <p className="text-[#969696] text-base leading-relaxed" style={{ fontSize: '15px', lineHeight: '1.8' }}>
                                        {service.description}
                                    </p>
                                </div>

                                {/* Image */}
                                <div className={`relative h-[280px] sm:h-[320px] md:h-[380px] lg:h-[450px] ${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                            </div>
                        </div>
                    </section>
                ))}
            </div>

            {/* Room Installations Section */}
            <section className="py-20 px-6 bg-white">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-[#969696] text-xs uppercase tracking-widest font-normal mb-3">
                            NOS CHAMBRES
                        </p>
                        <h2 className="text-3xl font-normal text-black">
                            Installations
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
                        {installations.map((item, index) => (
                            <div key={index} className="text-center">
                                <div className="w-16 h-16 mx-auto mb-6 text-[#CCCCCC]">
                                    {item.icon}
                                </div>
                                <h3 className="text-lg font-normal text-black mb-3">
                                    {item.title}
                                </h3>
                                <p className="text-[#969696] text-sm leading-relaxed px-4">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
