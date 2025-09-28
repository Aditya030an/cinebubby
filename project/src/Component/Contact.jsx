


import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="relative min-h-screen bg-black text-white pt-32 font-[Inter] overflow-hidden">
      {/* Subtle Grain Layer */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-mosaic.png')] opacity-10 z-0 pointer-events-none" />

      {/* Blurred Background Image */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549921296-3a6b515ba107?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-10 blur-md z-0" />

      {/* Gradient Top Layer */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-black via-black/90 to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 px-6 md:px-24 py-16 space-y-16">
        <motion.h2
          className="text-5xl md:text-6xl font-bold tracking-tight"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Contact<span className="text-red-500"></span>
        </motion.h2>
        <motion.p
          className="text-gray-400 text-lg max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Let’s connect and capture your moments with perfection.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-14">
          {/* Left Info Card */}
          <motion.div
            className="space-y-10"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="bg-black/40 backdrop-blur-md p-6 rounded-xl border border-white/10">
              <h3 className="text-xl font-semibold tracking-wide">Customer Care</h3>
              <p className="mt-2 text-gray-400"><span className="text-white">Phone:</span> 70679 36896, +91 90099 09434</p>
              <p className="text-gray-400"><span className="text-white">Email:</span> cinebuddy6@gmail.com</p>
              <div className="flex gap-3 mt-4">
                <a href="https://wa.me/919009909434" className="bg-green-500 hover:bg-green-600 px-5 py-2 rounded-full text-sm font-semibold transition">💬 WhatsApp</a>
              </div>
            </div>

            <div className="bg-black/40 backdrop-blur-md p-6 rounded-xl border border-white/10">
              <h3 className="text-xl font-semibold">Social Media</h3>
              <p className="text-gray-400 mt-2">
                📷 Instagram:{" "}
                <a
                  href="https://www.instagram.com/cinebuddy0?igsh=Z29ydHgxeXA5NzY="
                  className="text-red-400 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @cinebuddy0
                </a>
              </p>
              <p className="text-gray-400 mt-2">📍 Indore, Madhya Pradesh</p>
            </div>
          </motion.div>

          {/* Form Section */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="space-y-6 bg-gradient-to-br from-white/5 to-white/10 p-8 rounded-2xl border border-white/10 backdrop-blur-xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                required
                placeholder="Full Name"
                className="input-style"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                className="input-style"
              />
              <input
                type="text"
                placeholder="Mobile Number"
                className="input-style"
              />
              <select className="input-style text-gray-400">
                <option>Select Occasion</option>
                <option>Pre-Wedding Shoot</option>
                <option>Product Shoot</option>
                <option>Fashion Shoot</option>
                <option>Maternity Shoot</option>
                <option>Baby Shoot</option>
                <option>Interior Shoot</option>
              </select>
            </div>

            <textarea
              rows="5"
              placeholder="Your Message"
              className="input-style"
            ></textarea>

            <button
              type="submit"
              className="relative overflow-hidden w-full md:w-fit px-8 py-4 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-all"
            >
              <span className="z-10 relative">Send Message 🚀</span>
            </button>

            {/* Auto-response animation */}
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-green-400 text-sm font-medium mt-4"
              >
                ✅ Thank you! We'll get back to you shortly.
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>

      {/* Tailwind Custom Input Class */}
      <style>{`
        .input-style {
          background-color: transparent;
          border: 1px solid #444;
          padding: 1rem;
          border-radius: 0.5rem;
          width: 100%;
          color: white;
          placeholder-color: #aaa;
          outline: none;
          transition: border 0.3s ease;
        }
        .input-style:focus {
          border-color: #ef4444;
        }
      `}</style>
    </div>
  );
};

export default Contact;


