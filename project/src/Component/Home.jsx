
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import pre1 from './photos/pre1.jpg';
import wedding from './photos/wedding.jpg';
import fashion  from './photos/fashion.jpg';
import Studio from './photos/Studio.jpg';
import  jewellery from './photos/Jewellery.jpg';
import babies from './photos/babies.jpg';
import founder from './photos/bothfounder.jpg';
import Gallery from "./Gallery"
import bg1 from './photos/bg.jpg'; 
import bg2 from './photos/bg1.jpg';
import bg3 from './photos/bg3.jpg';

import { FaRegEnvelopeOpen } from "react-icons/fa";


const services = [
  {
    title: "Pre-wedding Shoot",
    subtitle: "Portrait",
    img: pre1,
  },
  {
    title: "Wedding Shoot",
    subtitle: "Fashion",
    img: wedding,
  },
  {
    title: "Fashion Shoot",
    subtitle: "Studio",
    img: fashion,
  },
  {
    title: "jewellery Shoot",
    subtitle: "Post Process",
    img: jewellery,
  },
  {
    title: "babies Shoot ",
    subtitle: "Creative",
    img: babies ,
  },
  {
    title: "Studio Shoot",
    subtitle: "Artist",
    img: Studio,
  },

];
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.8,
      ease: "easeOut",
    },
  }),
};


const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.25, duration: 0.8, ease: 'easeOut' },
  }),
};

const backgroundImages = [bg1, bg2, bg3];

const Home = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);


  return (
    <div className="bg-black  text-white font-sans">

      {/* Hero Section */}
      <section
        className="relative h-screen  flex items-center justify-center bg-cover bg-center transition-all duration-1000 ease-in-out"
        style={{ backgroundImage: `url(${backgroundImages[currentImage]})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-0" />

        <motion.div
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center max-w-4xl mx-auto px-6"
        >
          <motion.h1
            custom={1}
            variants={fadeInUp}
            className="text-5xl md:text-7xl font-[sansation] font-light tracking-widest mb-4"
          >
            Where Memories Become Cinematic
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeInUp}
            className="text-lg md:text-xl font-[sansation] text-white/80 max-w-2xl mx-auto"
          >
            Transforming your moments into timeless stories with a blend of art and emotion.
          </motion.p>

          <motion.button
            custom={3}
            variants={fadeInUp}
            className="mt-10 inline-flex font-[sansation] items-center gap-3 px-6 py-3 border border-white/30 bg-white/10 hover:bg-white hover:text-black transition backdrop-blur-lg"
          >
            Plan My Shoot <FaArrowRight />
          </motion.button>
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black to-transparent z-0" />
      </section>

      {/* Scroll Cue */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-[2px] h-14 bg-white/30 relative overflow-hidden rounded-full">
          <div className="absolute top-0 w-full h-3 bg-white animate-bounce" />
        </div>
        <p className="mt-2 text-xs font-[sansation] text-white/50">Scroll to explore</p>
      </div>
      



       

<div className="bg-gradient-to-b from-white to-gray-50 text-center py-28 px-6 font-light">
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="uppercase text-sm font-[sansation] tracking-widest text-gray-600"
      >
        Design & Photographer
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="text-5xl md:text-6xl font-[sansation] tracking-widest font-extralight mt-4"
      >
        Creative Elements
      </motion.h1>


      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="italic text-gray-500 font-[sansation] max-w-3xl mx-auto mt-4 text-lg"
      >
      Every love story is unique, and we feel privileged to capture the moments that make it unforgettable.’
      </motion.p>

      <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {services.map((service, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={i}
            className="relative rounded-xl shadow-md overflow-hidden bg-white"
          >
            <div className="aspect-[3/4] w-full">
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md text-gray-800 p-4 rounded-b-xl">
              <h2 className="text-lg font-semibold tracking-wide uppercase">
                {service.title}
              </h2>
              <p className="text-sm italic text-gray-600">{service.subtitle}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>



    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-[#fff] to-[#f7f7f7] px-4 py-20 overflow-hidden font-[Inter]">
      
      {/* Blurred Blob */}
      <div className="absolute -top-40 right-0 w-[400px] h-[400px] bg-pink-400 opacity-30 blur-[150px] rounded-full z-0 animate-pulse" />

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 bg-white/70 border border-white/40 backdrop-blur-lg shadow-xl rounded-2xl px-8 py-14 w-full max-w-xl text-center"
      >
        <h3 className="uppercase tracking-widest font-[sansation] text-sm text-gray-500 mb-4">
          Transparent & Tailored
        </h3>

        <h1 className="text-4xl md:text-5xl font-[sansation] font-bold  text-gray-900 mb-6">
          Pricing on Request.
        </h1>

        <div className="text-gray-700 font-[sansation] text-base md:text-lg space-y-4 mb-8">
          <p>
            Our wedding packages are crafted end-to-end with  <span className="font-medium">no hidden costs</span>.
          </p>
          <p>
            Share your vision with us — we’ll tailor a custom quote suited to your celebration.
          </p>
        </div>

        <div className="border-l border-gray-300 font-[sansation] pl-4 text-left text-gray-800 text-lg font-medium mb-8">
          Starting from <span className="text-pink-600 font-bold">INR 1,50,000</span><br />
          <span className="text-sm font-normal font-[sansation] text-gray-500">for Roka / Engagement</span>
        </div>

        {/* Call to Action */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="group inline-flex items-center gap-2 text-gray-900 font-medium text-base relative"
        >
          <FaRegEnvelopeOpen className="text-xl font-[sansation]" />
          REQUEST PRICES
          <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-pink-500 transition-all duration-300 group-hover:w-full"></span>
        </motion.button>
      </motion.div>
    </div>






    <section className="relative overflow-hidden bg-gradient-to-br from-[#1E1919] via-[#1C1A1A] to-[#131010] text-white px-6 md:px-16 py-28 font-light">
      {/* Decorative gold vector glow */}
      <div className="absolute w-[300px] h-[300px] bg-[#cda8693f] blur-[120px] rounded-full -top-20 -left-20 z-0"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 relative z-10 items-center">
        {/* Left - Image */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -top-10 -left-10 z-0 opacity-50">
            <svg width="160" height="100" viewBox="0 0 200 100" fill="none">
              <path
                d="M0 50C50 20 150 80 200 50"
                stroke="#CDA869"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M0 60C50 30 150 90 200 60"
                stroke="#CDA869"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M0 70C50 40 150 100 200 70"
                stroke="#CDA869"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>

          <img
            src= {founder}
            alt="Our Founders"
            className="relative z-10 rounded-xl shadow-xl object-cover w-full h-auto"
          />
        </motion.div>

        {/* Right - Story */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h2 className="text-[#CDA869] text-base font-[sansation] tracking-widest uppercase mb-3">
            Our Story
          </h2>

          <h1 className="text-5xl md:text-6xl font-[sansation]  mb-6 leading-tight">
            <span className="italic">A Decade</span> of{" "}
            <span className="font-semibold">Crafting</span>{" "}
            <span className="block uppercase tracking-wider">
              Unique <span className="italic font-light">Aesthetic</span>
            </span>
          </h1>

          <p className="text-lg text-gray-200 mb-5 font-[sansation] leading-relaxed">
            We still remember one of our earliest weddings. Nervous, excited, and not
            quite sure what magic we’d capture. But it happened.
          </p>

          <p className="text-base text-gray-400 font-[sansation] leading-relaxed">
            A quiet glance, a stolen breath, a shared look amidst the chaos — the couple
            paused, and in that moment, the world softened. That spark is our obsession.
          </p>
        </motion.div>
      </div>
    </section>






    <Gallery></Gallery>

    </div>
  );
};

export default Home;



