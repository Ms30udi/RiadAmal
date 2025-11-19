import React from 'react';
import CloudForm from '../components/CloudForm';

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#F9F5F2]">
      {/* Hero Section */}
      <section
        className="relative w-full h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(/assets/photos/contacthero.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            CONTACT AND CARDS
          </h1>
        </div>
      </section>

      {/* Hero Section with Split Layout */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-start">
            {/* Left Side - Title and Info */}
            <div className="space-y-8">
              <div>
                <h1 className="text-5xl lg:text-6xl font-bold text-[#2C3E50] mb-6">
                  Contact Us
                </h1>
                <p className="text-2xl text-[#916264] font-medium mb-4">
                  Be Near to Riad Amal
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  We'd love to hear from you. Whether you're planning a visit, have questions about our services, or just want to say hello, feel free to reach out.
                </p>
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#916264] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#2C3E50] mb-1">Address</h3>
                    <p className="text-gray-600">Medina, Marrakech<br />Morocco, 40000</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#916264] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#2C3E50] mb-1">Phone</h3>
                    <p className="text-gray-600">+212 XXX-XXXXXX</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#916264] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#2C3E50] mb-1">Email</h3>
                    <p className="text-gray-600">contact@riadamal.com</p>
                  </div>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="bg-[#F9F5F2] p-6 rounded-xl">
                <h3 className="font-semibold text-[#2C3E50] mb-3">Reception Hours</h3>
                <div className="space-y-2 text-gray-600">
                  <p>Monday - Sunday: 24/7</p>
                  <p className="text-sm text-gray-500">We're always here to assist you</p>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="lg:sticky lg:top-24">
              <CloudForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map and Info Cards as single side-by-side section */}
      <section className="py-20 px-4 bg-[#F9F5F2]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-[#2C3E50] mb-8 text-center">
            Find Us
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Located in the heart of Marrakech's historic Medina
          </p>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left: Map */}
            <div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px] min-h-[600px]">
                <div className="absolute inset-0 border-4 border-[#916264] rounded-2xl pointer-events-none z-10"></div>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3397.591392464567!2d-7.992103!3d31.631523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdafee8d96179e51%3A0x5950b6534f87adb8!2sMarrakech%20Medina!5e0!3m2!1sen!2sma!4v1234567890"
                  width="100%"
                  height="100%"
                  className="h-full"
                  style={{ border: 0, filter: 'grayscale(20%) contrast(1.1) sepia(10%)' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Riad Amal Location"
                ></iframe>
              </div>
            </div>
            {/* Right: Map Info Cards */}
            <div className="flex flex-col gap-8">
              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-16 h-16 bg-[#916264] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h3 className="font-semibold text-[#2C3E50] mb-2">Easy Access</h3>
                <p className="text-gray-600 text-sm">5 minutes walk from Jemaa el-Fnaa</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-16 h-16 bg-[#916264] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-[#2C3E50] mb-2">Book Now</h3>
                <p className="text-gray-600 text-sm">Reservations available 24/7</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-16 h-16 bg-[#916264] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h3 className="font-semibold text-[#2C3E50] mb-2">Airport Transfer</h3>
                <p className="text-gray-600 text-sm">Pick-up service available</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
