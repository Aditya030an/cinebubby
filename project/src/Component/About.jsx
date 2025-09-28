

import React from "react";
import { motion } from "framer-motion";
import foundersImage from "./photos/founder.png";
import founderboth from "./photos/bothfounder1.jpg";
import founder from "./photos/bothfounder.jpg";
import lucky from "./photos/lucky.jpg";
import Colorbomb from "./Colorbomb.jsx";
const fadeUp = {
  hidden: { opacity: 0, y: 100 },
  visible: { opacity: 1, y: 0 },
};
const About = () => {
  return (
    <div className="font-sans text-white">
      {/* Hero Section */}
      <div
        className="relative h-screen w-full bg-cover bg-center flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1542206395-9feb3edaa68d?auto=format&fit=crop&w=1470&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm z-0" />
        <div className="absolute inset-0 z-0 bg-[url('/grain.png')] opacity-10 mix-blend-overlay pointer-events-none" />
        <motion.h1
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative z-10 text-white text-6xl md:text-8xl font-black tracking-widest uppercase drop-shadow-2xl"
        >
          CINEBUDDY
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="text-gray-300 mt-6 text-xl md:text-2xl font-light relative z-10"
        >
         
        </motion.p>
      </div>

      {/* Story Section */}
      <section className="relative bg-[#0F0E0E] text-white overflow-hidden font-sans py-32 scroll-smooth">
      {/* Optional Color Bomb Cursor */}
      <Colorbomb />

      {/* --- Background --- */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Noise Texture with scroll */}
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] animate-[scrollNoise_120s_linear_infinite]" />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:20px_20px] opacity-5" />

        {/* Glow Orbs */}
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute w-[600px] h-[600px] bg-gradient-to-br from-[#d6a65033] to-transparent blur-[160px] top-[20%] left-[-100px] rounded-full"
        />
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute w-[400px] h-[400px] bg-purple-400/10 blur-[120px] bottom-[20%] right-[-100px] rounded-full"
        />

        {/* Floating Stars */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-[2px] h-[2px] bg-white/20 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.2, 0.6, 0.2],
                y: [0, -10, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>
      </div>

      {/* --- Header --- */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center max-w-5xl mx-auto px-6"
      >
     <motion.h1
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.5 }}
  variants={{
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } }
  }}
  className="text-6xl md:text-7xl font-extralight tracking-tight leading-tight mix-blend-screen backdrop-blur-sm"
>
  <motion.span
    variants={{
      hidden: { opacity: 0, x: -80 },
      visible: { opacity: 1, x: 0 }
    }}
    transition={{ delay: 0.2 }}
    className="italic inline-block font-[sansation]"
  >
    A{" "}
  </motion.span>
  <motion.span
    variants={{
      hidden: { opacity: 0, x: 80 },
      visible: { opacity: 1, x: 0 }
    }}
    transition={{ delay: 0.4 }}
    className="italic inline-block  font-[sansation]"
  >
    decade{" "}
  </motion.span>
  <motion.span
    variants={{
      hidden: { opacity: 0, y: -60 },
      visible: { opacity: 1, y: 0 }
    }}
    transition={{ delay: 0.6 }}
    className="uppercase font-[sansation] font-semibold block"
  >
    of building distinctive
  </motion.span>
  <motion.span
    variants={{
      hidden: { opacity: 0 },
      visible: { opacity: 1 }
    }}
    transition={{ delay: 0.8 }}
    className="italic font-[sansation] block mt-2"
  >
    aesthetic.
  </motion.span>
</motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-gray-400 text-xl mt-8 font-[sansation] font-light"
        >
          Rooted in authenticity. Crafted with soul. Powered by story.
        </motion.p>
      </motion.div>

      {/* Divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="w-24 h-[2px] bg-[#D6A650] mx-auto my-14 origin-left"
      />

      {/* --- Section 1 --- */}
      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center px-6 md:px-0">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          whileHover={{ scale: 1.03 }}
          className="overflow-hidden rounded-3xl shadow-2xl max-h-[500px]"
        >
          <img
            src={founder}
            alt="Founders"
            className="object-cover w-full h-full hover:scale-110 transition-all duration-700 ease-in-out brightness-90"
          />
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="space-y-6"
        >
          <h2 className="text-[#D6A650] text-xl uppercase font-[sansation] tracking-widest font-semibold">
            Our Beginning
          </h2>
          <p className="text-gray-300 text-xl font-[sansation] leading-loose font-light">
            It started with a friend’s wedding. One camera. Zero rules. That
            single ask ignited everything. No big studio, no team — just the
            desire to document love in its rawest form.
          </p>
          <p className="text-gray-500 font-[sansation] italic text-base">
            The stories chose us.
          </p>
        </motion.div>
      </div>

      {/* Divider Shape */}
     {/* Divider Shape (Fix color from white to dark tone) */}
<div className="absolute bottom-0 left-0 w-full rotate-180 z-0">
  <svg
    className="relative block w-[calc(150%+1.3px)] h-[80px]"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1600 80"
  >
    <path
      d="M0,0 C600,100 1000,-100 1600,0 L1600,80 L0,80 Z"
      fill="#0F0E0E" // MATCH background color
    />
  </svg>
</div>

      {/* --- Section 2 --- */}
      <div className="relative z-10 max-w-6xl mx-auto mt-36 grid md:grid-cols-2 gap-16 items-center px-6 md:px-0">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="space-y-6"
        >
          <p className="text-white text-xl font-[sansation] leading-loose">
            Today, we’re more than photographers. We’re curators of memory.
            Every story we tell — a signature blend of mood, light, and
            intimacy. Capturing not just what’s seen, but what’s felt.
          </p>
          <p className="text-[#D6A650] font-[sansation] italic font-medium text-lg">
            — Rohit & Vishal
          </p>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          whileHover={{ scale: 1.03 }}
          className="overflow-hidden rounded-3xl shadow-xl max-h-[500px]"
        >
          <img
            src={founderboth}
            alt="Behind the scenes"
            className="object-cover w-full h-full hover:scale-110 transition duration-700 ease-in-out"
          />
        </motion.div>
      </div>
    </section>

      {/* Founders Section */}
      <section className="bg-[#FAF6F0] py-24 px-6 md:px-20 text-center text-black">
  <motion.h2
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    className="text-4xl md:text-5xl font-light font-[sansation] mb-2 uppercase"
  >
    OUR FOUNDERS
  </motion.h2>
  <motion.h3
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 0.2 }}
    className="text-2xl font-[sansation] md:text-3xl italic font-light mb-16"
  >
    and <span className="not-italic font-semibold">TEAM</span>
  </motion.h3>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
    {[foundersImage, lucky].map((src, idx) => (
      <motion.div
        key={idx}
        whileHover={{ scale: 1.02 }}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative group aspect-[3/4] overflow-hidden"
      >
        {/* Force matching size */}
        <img
          src={src}
          alt={`Founder ${idx + 1}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Name overlay */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
          <p className="text-3xl font-semibold drop-shadow-xl">
            {idx === 0 ? "Rohit" : "Lucky"}
          </p>
          <p className="text-sm font-light tracking-wider drop-shadow-md">Founder</p>
        </div>
      </motion.div>
    ))}
  </div>
</section>
    </div>
  );
};

export default About;





// import React from "react";
// import { motion } from "framer-motion";
// import founderboth from "./photos/bothfounder1.jpg";
// import founder from "./photos/bothfounder.jpg";
// import Colorbomb from "./Colorbomb.jsx"; // Optional: Only if you want color-following orb on cursor

// const fadeUp = {
//   hidden: { opacity: 0, y: 100 },
//   visible: { opacity: 1, y: 0 },
// };

// const CinematicAbout = () => {
//   return (
//     <section className="relative bg-[#0F0E0E] text-white overflow-hidden font-sans py-32 scroll-smooth">
//       {/* Optional Color Bomb Cursor */}
//       <Colorbomb />

//       {/* --- Background --- */}
//       <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
//         {/* Noise Texture with scroll */}
//         <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] animate-[scrollNoise_120s_linear_infinite]" />

//         {/* Grid Pattern */}
//         <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:20px_20px] opacity-5" />

//         {/* Glow Orbs */}
//         <motion.div
//           animate={{ scale: [1, 1.1, 1] }}
//           transition={{ duration: 15, repeat: Infinity }}
//           className="absolute w-[600px] h-[600px] bg-gradient-to-br from-[#d6a65033] to-transparent blur-[160px] top-[20%] left-[-100px] rounded-full"
//         />
//         <motion.div
//           animate={{ y: [0, -30, 0], x: [0, 30, 0] }}
//           transition={{ duration: 20, repeat: Infinity }}
//           className="absolute w-[400px] h-[400px] bg-purple-400/10 blur-[120px] bottom-[20%] right-[-100px] rounded-full"
//         />

//         {/* Floating Stars */}
//         <div className="absolute inset-0">
//           {[...Array(30)].map((_, i) => (
//             <motion.div
//               key={i}
//               className="absolute w-[2px] h-[2px] bg-white/20 rounded-full"
//               style={{
//                 top: `${Math.random() * 100}%`,
//                 left: `${Math.random() * 100}%`,
//               }}
//               animate={{
//                 opacity: [0.2, 0.6, 0.2],
//                 y: [0, -10, 0],
//               }}
//               transition={{
//                 duration: Math.random() * 10 + 5,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//                 delay: Math.random() * 5,
//               }}
//             />
//           ))}
//         </div>
//       </div>

//       {/* --- Header --- */}
//       <motion.div
//         variants={fadeUp}
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true }}
//         transition={{ duration: 1 }}
//         className="relative z-10 text-center max-w-5xl mx-auto px-6"
//       >
//         <h1 className="text-6xl md:text-7xl font-extralight tracking-tight leading-tight mix-blend-screen backdrop-blur-sm">
//           <motion.span
//             initial={{ opacity: 0, x: -80 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.2 }}
//             className="italic"
//           >
//             A{" "}
//           </motion.span>
//           <motion.span
//             initial={{ opacity: 0, x: 80 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.3 }}
//             className="italic"
//           >
//             decade{" "}
//           </motion.span>
//           <motion.span
//             initial={{ opacity: 0, y: -60 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.5 }}
//             className="uppercase font-semibold block"
//           >
//             of building distinctive
//           </motion.span>
//           <span className="italic block mt-2">aesthetic.</span>
//         </h1>
//         <motion.p
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ delay: 0.6 }}
//           className="text-gray-400 text-xl mt-8 font-light"
//         >
//           Rooted in authenticity. Crafted with soul. Powered by story.
//         </motion.p>
//       </motion.div>

//       {/* Divider */}
//       <motion.div
//         initial={{ scaleX: 0 }}
//         whileInView={{ scaleX: 1 }}
//         transition={{ duration: 1, delay: 0.8 }}
//         className="w-24 h-[2px] bg-[#D6A650] mx-auto my-14 origin-left"
//       />

//       {/* --- Section 1 --- */}
//       <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center px-6 md:px-0">
//         <motion.div
//           initial={{ x: -100, opacity: 0 }}
//           whileInView={{ x: 0, opacity: 1 }}
//           transition={{ duration: 1 }}
//           whileHover={{ scale: 1.03 }}
//           className="overflow-hidden rounded-3xl shadow-2xl max-h-[500px]"
//         >
//           <img
//             src={founder}
//             alt="Founders"
//             className="object-cover w-full h-full hover:scale-110 transition-all duration-700 ease-in-out brightness-90"
//           />
//         </motion.div>

//         <motion.div
//           initial={{ x: 100, opacity: 0 }}
//           whileInView={{ x: 0, opacity: 1 }}
//           transition={{ duration: 1 }}
//           className="space-y-6"
//         >
//           <h2 className="text-[#D6A650] text-sm uppercase tracking-widest font-semibold">
//             Our Beginning
//           </h2>
//           <p className="text-gray-300 text-xl leading-loose font-light">
//             It started with a friend’s wedding. One camera. Zero rules. That
//             single ask ignited everything. No big studio, no team — just the
//             desire to document love in its rawest form.
//           </p>
//           <p className="text-gray-500 italic text-base">
//             The stories chose us.
//           </p>
//         </motion.div>
//       </div>

//       {/* Divider Shape */}
//       <div className="absolute bottom-0 left-0 w-full rotate-180 z-0">
//         <svg
//           className="relative block w-[calc(150%+1.3px)] h-[80px]"
//           xmlns="http://www.w3.org/2000/svg"
//           viewBox="0 0 1600 80"
//         >
//           <path
//             d="M0,0 C600,100 1000,-100 1600,0 L1600,80 L0,80 Z"
//             fill="#FAF6F0"
//           />
//         </svg>
//       </div>

//       {/* --- Section 2 --- */}
//       <div className="relative z-10 max-w-6xl mx-auto mt-36 grid md:grid-cols-2 gap-16 items-center px-6 md:px-0">
//         <motion.div
//           initial={{ x: -100, opacity: 0 }}
//           whileInView={{ x: 0, opacity: 1 }}
//           transition={{ duration: 1 }}
//           className="space-y-6"
//         >
//           <p className="text-white text-xl leading-loose">
//             Today, we’re more than photographers. We’re curators of memory.
//             Every story we tell — a signature blend of mood, light, and
//             intimacy. Capturing not just what’s seen, but what’s felt.
//           </p>
//           <p className="text-[#D6A650] italic font-medium text-lg">
//             — Rohit & Lucky
//           </p>
//         </motion.div>

//         <motion.div
//           initial={{ x: 100, opacity: 0 }}
//           whileInView={{ x: 0, opacity: 1 }}
//           transition={{ duration: 1 }}
//           whileHover={{ scale: 1.03 }}
//           className="overflow-hidden rounded-3xl shadow-xl max-h-[500px]"
//         >
//           <img
//             src={founderboth}
//             alt="Behind the scenes"
//             className="object-cover w-full h-full hover:scale-110 transition duration-700 ease-in-out"
//           />
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default CinematicAbout;