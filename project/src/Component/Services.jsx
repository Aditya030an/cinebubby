import React, { useState } from "react";

// const categories = [
//   "Wedding",
//   "Pre-Wedding",
//   "Product Shoot",
//   "Interior Photography",
//   "Studio Photography",
//   "Baby Shoot",
//   "Maternity Shoot",
//   "Fashion Shoot",
// ];

const categories = [
  "All",
  "Wedding",
  "Pre-Wedding",
  "Product Shoot",
  "Interior Photography",
  "Studio Photography",
  "Baby Shoot",
  "Maternity Shoot",
  "Jewellery",
  "Fashion Shoot",
];


const imageModules = import.meta.glob('./photos/*.{jpg,jpeg,JPG,png}', { eager: true });

const images = [];

for (const path in imageModules) {
  const fileName = path.split('/').pop().toLowerCase(); // get file name from path

  let category = "Others";

  if (fileName.startsWith('wedding')) category = "Wedding";
  else if (fileName.startsWith('prewedding') || fileName.startsWith('pre')) category = "Pre-Wedding";
  else if (fileName.startsWith('maternity')) category = "Maternity Shoot";
  else if (fileName.startsWith('product')) category = "Product Shoot";
  else if (fileName.startsWith('baby') || fileName.startsWith('babies')) category = "Baby Shoot";
  else if (fileName.startsWith('jewellery')) category = "Jewellery";
  else if (fileName.startsWith('studio')) category = "Studio Photography";
  else if (fileName.startsWith('architect')) category = "Interior Photography";
  else if (fileName.startsWith('fashion')) category = "Fashion Shoot";

  images.push({
    category,
    url: imageModules[path].default,
  });
}


import bgPattern from "./photos/bg-image.jpg";
// const images = [
//   {
//     category: "Pre-Wedding",
//     url: "https://via.placeholder.com/500x300?text=Pre+1",
//   },
//   {
//     category: "Wedding",
//     url: "https://via.placeholder.com/500x300?text=Wed+1",
//   },
//   {
//     category: "Ring Ceremony",
//     url: "https://via.placeholder.com/500x300?text=Ring+1",
//   },
//   {
//     category: "Wedding",
//     url: "https://via.placeholder.com/500x300?text=Wed+2",
//   },
//   {
//     category: "Pre-Wedding",
//     url: "https://via.placeholder.com/500x300?text=Pre+2",
//   },
//   {
//     category: "Ring Ceremony",
//     url: "https://via.placeholder.com/500x300?text=Ring+2",
//   },
// ];

const Services = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages =
    activeCategory === "All"
      ? images
      : images.filter((img) => img.category === activeCategory);

  return (
    <div
      id="services"
      className="relative min-h-screen px-4 py-12 mt-[100px]"
      style={{
        backgroundImage: `url(${bgPattern})`,
        backgroundRepeat: "repeat",
        backgroundSize: "auto",
      }}
    >
      {/* White transparent overlay */}
      <div className="absolute inset-0  pointer-events-none z-0" />

      {/* Actual content goes here */}
      <div className="relative z-10">
        {/* ...Your filter buttons, images, etc. */}
      </div>

      {/* Filter Buttons */}
      <div className="relative w-full overflow-x-auto">
        <div className="flex w-max gap-3 md:gap-6 px-4 md:px-8 py-4 justify-start md:justify-center whitespace-nowrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full border font-medium uppercase tracking-wide text-sm transition duration-300 ${
                activeCategory === category
                  ? "bg-[#b89f6d] text-white shadow-lg"
                  : "bg-white text-gray-600 hover:bg-[#f3efe9] border-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {filteredImages.map((img, index) => (
          <div
            key={index}
            className="rounded overflow-hidden shadow-md hover:scale-105 transition-transform duration-300"
          >
            <img
              src={img.url}
              alt={`Gallery ${index}`}
              className="w-full h-auto object-cover"
            />
          </div>
        ))}
      </div>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919999999999"
        className="fixed bottom-6 right-6 z-50"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          className="w-14 h-14"
        />
      </a>
    </div>
  );
};

export default Services;
