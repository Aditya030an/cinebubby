

// import { useEffect } from "react";
// import { motion } from "framer-motion";
// import gsap from "gsap";
// import ScrollTrigger from "gsap/ScrollTrigger";
// import { FaWhatsapp } from "react-icons/fa";
// import img1 from "./photos/pre3.jpg";

// // Sample images – replace with real ones
// const images = Array(12).fill(img1);

// gsap.registerPlugin(ScrollTrigger);

// export default function WeddingGalleryNextLevel() {
//   useEffect(() => {
//     gsap.utils.toArray(".photo").forEach((el, index) => {
//       gsap.fromTo(
//         el,
//         { opacity: 0, y: 80 },
//         {
//           opacity: 1,
//           y: 0,
//           duration: 1.4,
//           ease: "power3.out",
//           scrollTrigger: {
//             trigger: el,
//             start: "top 80%",
//             toggleActions: "play none none none",
//           },
//         }
//       );
//     });
//   }, []);

//   return (
//     <div className="bg-gradient-to-b from-[#fefefe] to-[#f4f4f4] min-h-screen w-full px-6 md:px-20 py-28">
      
//       {/* Heading */}
//       <motion.h1
//         initial={{ opacity: 0, y: -80 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1.4 }}
//         className="text-5xl md:text-7xl font-serif font-bold text-center mb-8 text-gray-800"
//       >
//         Eternal Wedding Stories
//       </motion.h1>

//       <motion.p
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.3, duration: 1 }}
//         className="text-center text-gray-500 text-xl max-w-3xl mx-auto mb-24"
//       >
//         A cinematic gallery of pure love, captured through moments of elegance and joy.
//       </motion.p>

//       {/* Gallery Grid */}
//       <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
//         {images.map((src, index) => (
//           <div key={index} className="photo relative group overflow-hidden rounded-3xl shadow-xl">
//             <img
//               src={src}
//               alt={`photo-${index}`}
//               className="w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end p-4 rounded-3xl">
//               <p className="text-white text-lg font-medium tracking-wide">Memory #{index + 1}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* WhatsApp CTA */}
//       <motion.a
//         href="https://wa.me/919000000000"
//         className="fixed bottom-6 right-6 flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full shadow-xl text-base md:text-lg font-semibold z-50"
//         whileHover={{ scale: 1.1 }}
//         transition={{ type: "spring", stiffness: 200 }}
//       >
//         <FaWhatsapp className="text-2xl" /> Let’s Talk
//       </motion.a>
//     </div>
//   );
// }



import { useEffect, useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import img1 from "./photos/pre3.jpg";

// Register plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const images = Array(12).fill(img1); // Use real imports in production

export default function WeddingGalleryGSAP() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".photo-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: i * 0.15,
            ease: "power4.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#f9f9f9] text-gray-900 px-6 md:px-24 py-20 font-sans relative"
    >
      {/* Hero Section */}
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
          Timeless Wedding Stories
        </h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
          From emotional glances to euphoric celebrations, each photo is a piece of your love story.
        </p>
      </div>

      {/* Gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {images.map((src, i) => (
          <div
            key={i}
            className="photo-card overflow-hidden rounded-3xl shadow-xl relative group"
          >
            <img
              src={src}
              alt={`img-${i}`}
              className="w-full h-[450px] object-cover transform group-hover:scale-105 transition duration-700 ease-in-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end p-6">
              <p className="text-white text-lg font-semibold">Memory #{i + 1}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-pink-300 rounded-full blur-3xl opacity-40 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-300 rounded-full blur-3xl opacity-40 animate-ping" />

      {/* WhatsApp CTA */}
      <a
        href="https://wa.me/919000000000"
        className="fixed bottom-6 right-6 flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-full shadow-lg text-base md:text-lg font-semibold z-50 backdrop-blur-md"
      >
        <FaWhatsapp className="text-2xl" /> Let's Talk
      </a>
    </div>
  );
}