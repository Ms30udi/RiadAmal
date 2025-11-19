import React from 'react';

const StickyGallery = ({ images }) => {
  // Ensure we have at least 15 images by filling with placeholders if needed
  const allImages = [...images];
  while (allImages.length < 15) {
    allImages.push(images[images.length % images.length]);
  }

  // Split images more evenly
  const col1Images = [];
  const col2Images = [];
  const col3Images = [];

  allImages.forEach((img, i) => {
    if (i % 3 === 0) col1Images.push(img);
    else if (i % 3 === 1) col2Images.push(img);
    else col3Images.push(img);
  });

  return (
    <section className="w-full bg-[#F9F5F2] py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-12 gap-4">
          {/* Left Column - Scrolling */}
          <div className="grid gap-4 col-span-4">
            {col1Images.map((img, index) => (
              <figure key={`col1-${index}`} className="w-full">
                <img
                  src={img}
                  alt={`Gallery left ${index + 1}`}
                  className="w-full h-96 object-cover rounded-lg shadow-lg transition-transform duration-300 hover:scale-105"
                  onError={(e) => {
                    console.log('Failed to load:', img);
                    e.target.src = 'https://via.placeholder.com/800x600?text=Image+Not+Found';
                  }}
                />
              </figure>
            ))}
          </div>

          {/* Middle Column - Sticky */}
          <div className="sticky top-20 h-screen col-span-4 gap-4 grid grid-rows-3">
            {col2Images.slice(0, 3).map((img, index) => (
              <figure key={`col2-${index}`} className="w-full h-full">
                <img
                  src={img}
                  alt={`Gallery sticky ${index + 1}`}
                  className="h-full w-full object-cover rounded-lg shadow-lg"
                  onError={(e) => {
                    console.log('Failed to load sticky:', img);
                    e.target.src = 'https://via.placeholder.com/800x600?text=Sticky+Image';
                  }}
                />
              </figure>
            ))}
          </div>

          {/* Right Column - Scrolling */}
          <div className="grid gap-4 col-span-4">
            {col3Images.map((img, index) => (
              <figure key={`col3-${index}`} className="w-full">
                <img
                  src={img}
                  alt={`Gallery right ${index + 1}`}
                  className="w-full h-96 object-cover rounded-lg shadow-lg transition-transform duration-300 hover:scale-105"
                  onError={(e) => {
                    console.log('Failed to load:', img);
                    e.target.src = 'https://via.placeholder.com/800x600?text=Image+Not+Found';
                  }}
                />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StickyGallery;
