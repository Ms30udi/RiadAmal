import React, { useState } from 'react';

const Rooms = () => {
  const [showAllRooms, setShowAllRooms] = useState(false);

  const rooms = [
    {
      id: 1,
      name: "EXCLUSIVE LOCATION",
      guests: "1-16 Guests",
      surface: "485 m²",
      price: "From 970 £",
      image: "/assets/photos/chambre1.jpg"
    },
    {
      id: 2,
      name: "MHAMID ROOM",
      guests: "2 Guests",
      surface: "25 m²",
      price: "From 160 £",
      image: "/assets/photos/chambre2.jpg"
    },
    {
      id: 3,
      name: "IMSOUANE ROOM",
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
      image: "/assets/photos/chambre6.jpg"
    }
  ];

  const displayedRooms = showAllRooms ? rooms : rooms.slice(0, 3);

  return (
    <section id="rooms" className="py-12 md:py-16 lg:py-20 px-4 md:px-6 bg-[#F9F5F2]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-16 text-gray-900">Our Rooms</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedRooms.map((room) => (
            <div key={room.id} className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="relative h-[300px] sm:h-[320px] md:h-[360px] lg:h-[400px]">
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
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span>{room.guests}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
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
            className="bg-[#2C5F5F] text-white px-12 py-4 rounded-lg hover:bg-[#234a4a] transition-colors duration-300 font-medium uppercase tracking-wide"
          >
            {showAllRooms ? 'SHOW LESS' : 'MORE ROOMS'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Rooms;