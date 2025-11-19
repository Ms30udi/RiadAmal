import React, { useState, useEffect } from "react";

const CloudForm = () => {
  const [isTyping, setIsTyping] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [eyePos, setEyePos] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    const handleMouse = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  useEffect(() => {
    const offsetX = ((cursor.x / window.innerWidth) - 0.5) * 40;
    const offsetY = ((cursor.y / window.innerHeight) - 0.5) * 20;
    setEyePos({ x: offsetX, y: offsetY });
  }, [cursor]);

  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 200);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="bg-white/30 backdrop-blur-md rounded-xl shadow-xl p-8 flex flex-col items-center gap-6 w-full border border-[#916264]/20">
      {/* Cartoon Cloud Face */}
      <div className="relative w-70 h-40">
        <svg width="280" height="160" viewBox="0 0 280 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="140" cy="80" rx="120" ry="70" fill="#916264" opacity="0.2"/>
          <ellipse cx="80" cy="80" rx="60" ry="60" fill="#916264" opacity="0.3"/>
          <ellipse cx="200" cy="80" rx="60" ry="60" fill="#916264" opacity="0.3"/>
        </svg>

        {["left", "right"].map((side, idx) => (
          <div
            key={side}
            className="absolute flex justify-center items-end overflow-hidden bg-white"
            style={{
              top: 60,
              left: idx === 0 ? 80 : 150,
              width: 28,
              height: isTyping ? 4 : blink ? 6 : 40,
              borderRadius: isTyping || blink ? "2px" : "50% / 60%",
              backgroundColor: isTyping ? "#2C3E50" : "white",
              transition: "all 0.15s ease",
              border: '2px solid #2C3E50'
            }}
          >
            {!isTyping && (
              <div
                className="bg-[#2C3E50]"
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  marginBottom: 4,
                  transform: `translate(${eyePos.x}px, 0px)`,
                  transition: "all 0.1s ease",
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-[#2C3E50]">Name</label>
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="flex h-10 w-full rounded-lg border border-[#916264]/30 bg-white px-3 py-2 text-sm text-[#2C3E50] shadow-sm transition-all placeholder:text-gray-400 focus:border-[#916264] focus:outline-none focus:ring-2 focus:ring-[#916264]/20"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-[#2C3E50]">Email</label>
          <input
            name="email"
            type="email"
            placeholder="your.email@example.com"
            value={formData.email}
            onChange={handleChange}
            className="flex h-10 w-full rounded-lg border border-[#916264]/30 bg-white px-3 py-2 text-sm text-[#2C3E50] shadow-sm transition-all placeholder:text-gray-400 focus:border-[#916264] focus:outline-none focus:ring-2 focus:ring-[#916264]/20"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-[#2C3E50]">Subject</label>
          <input
            name="subject"
            type="text"
            placeholder="What's this about?"
            value={formData.subject}
            onChange={handleChange}
            onFocus={() => setIsTyping(true)}
            onBlur={() => setIsTyping(false)}
            className="flex h-10 w-full rounded-lg border border-[#916264]/30 bg-white px-3 py-2 text-sm text-[#2C3E50] shadow-sm transition-all placeholder:text-gray-400 focus:border-[#916264] focus:outline-none focus:ring-2 focus:ring-[#916264]/20"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-[#2C3E50]">Message</label>
          <textarea
            name="message"
            placeholder="Tell us more..."
            value={formData.message}
            onChange={handleChange}
            rows="4"
            className="flex w-full rounded-lg border border-[#916264]/30 bg-white px-3 py-2 text-sm text-[#2C3E50] shadow-sm transition-all placeholder:text-gray-400 focus:border-[#916264] focus:outline-none focus:ring-2 focus:ring-[#916264]/20 resize-none"
            required
          />
        </div>

        <button
          type="submit"
          className="mt-2 w-full h-10 bg-[#916264] text-white rounded-lg font-medium hover:bg-[#7a5254] transition-colors shadow-sm"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default CloudForm;
