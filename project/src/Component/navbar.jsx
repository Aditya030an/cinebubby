// import React, { useState, useEffect } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { motion } from "framer-motion";
// import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
// import logo from "./photos/finallogo.png"; // Update path if needed
// import { useNavigate } from "react-router-dom";

// const fadeInUp = {
//   hidden: { opacity: 0, y: 20 },
//   visible: (i = 1) => ({
//     opacity: 1,
//     y: 0,
//     transition: { delay: i * 0.1, duration: 0.4, ease: "easeOut" },
//   }),
// };

// const navItems = [
//   { name: "Home", path: "/" },
//   { name: "About", path: "/about" },
//   { name: "Services", path: "/services" },
//   { name: "Contact", path: "/contact" },
//   { name: "Pricing", path: "/Pricing" },
// ];

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [showNavbar, setShowNavbar] = useState(true);
//   const [lastScrollY, setLastScrollY] = useState(0);
//   const location = useLocation();
//   const currentPath = location.pathname;
//   const navigate = useNavigate();
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     const loggedIn = token !== null;
//     setIsLoggedIn(loggedIn);
//   }, [token]);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     setIsLoggedIn(false);
//     navigate("/");
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       const currentY = window.scrollY;
//       if (currentY > lastScrollY && currentY > 100) {
//         setShowNavbar(false);
//       } else {
//         setShowNavbar(true);
//       }
//       setLastScrollY(currentY);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [lastScrollY]);

//   return (
//     <nav
//       className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-500 ${
//         showNavbar ? "translate-y-0" : "-translate-y-full"
//       } bg-[#ede5e3]/40 backdrop-blur-md shadow-md`}
//     >
//       {/* Desktop Navbar */}
//       <div className="hidden md:flex justify-between items-center px-6 py-2">
//         {/* Logo */}
//         <motion.img
//           src={logo}
//           alt="Logo"
//           className="w-[120px] h-auto cursor-pointer"
//           initial="hidden"
//           animate="visible"
//           variants={fadeInUp}
//         />

//         {/* Menu Items */}
//         <ul className="flex space-x-8 text-base md:text-lg tracking-wide uppercase font-medium">
//           {navItems.map((item, index) => (
//             <motion.li
//               key={index}
//               custom={index + 1}
//               initial="hidden"
//               animate="visible"
//               variants={fadeInUp}
//               className={`cursor-pointer ${
//                 currentPath === item.path
//                   ? "text-[#b89f6d]"
//                   : "text-black hover:text-[#b89f6d]/80 transition"
//               }`}
//             >
//               <Link to={item.path}>{item.name}</Link>
//             </motion.li>
//           ))}
//         </ul>

//          {/* Auth Buttons */}
//            {!isLoggedIn ? (
//             <div className="flex items-center gap-2">
//               <Link to="/login">
//                 <button className="bg-yellow-400 text-black px-4 py-2 rounded-[12px] hover:bg-yellow-500 transition-all duration-300">
//                   Login
//                 </button>
//               </Link>
//               <Link to="/signup">
//                 <button className="bg-green-600 text-white px-5 py-2 rounded-[12px] font-semibold hover:bg-green-700 transition duration-300">
//                   Signup
//                 </button>
//               </Link>
//             </div>
//           ) : (
//             <button
//               onClick={handleLogout}
//               className="bg-red-500 text-white px-5 py-2 rounded-[12px] font-semibold hover:bg-red-600 transition duration-300"
//             >
//               Logout
//             </button>
//           )}
//       </div>

//       {/* Mobile Navbar */}
//       <div className="md:hidden flex justify-between items-center px-4 py-2">
//         <motion.img
//           src={logo}
//           alt="Logo"
//           className="w-[100px] h-auto"
//           initial="hidden"
//           animate="visible"
//           variants={fadeInUp}
//         />

//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="text-black text-2xl p-1 rounded-md hover:bg-black/5 transition-colors"
//           aria-label="Toggle Menu"
//         >
//           {isOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
//         </button>
//       </div>

//       {/* Mobile Dropdown */}
//       <motion.ul
//         className={`md:hidden bg-[#ede5e3]/60 backdrop-blur-md overflow-hidden transition-[max-height, padding] duration-300 ease-in-out flex flex-col items-center space-y-4 ${
//           isOpen ? "max-h-96 py-4" : "max-h-0 py-0"
//         }`}
//         initial={false}
//         animate={isOpen ? "open" : "closed"}
//       >
//         {navItems.map((item, index) => (
//           <li
//             key={index}
//             className={`uppercase font-semibold text-base w-full text-center ${
//               currentPath === item.path
//                 ? "text-[#b89f6d]"
//                 : "text-black hover:text-[#b89f6d]"
//             }`}
//             onClick={() => setIsOpen(false)}
//           >
//             <Link to={item.path}>{item.name}</Link>
//           </li>
//         ))}
//       </motion.ul>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import axios from "axios";
import { toast } from "react-toastify";

const API_URL = import.meta.env.VITE_APP_API_URL || "http://localhost:8080";

import logo from "./photos/logowhite.png";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
  { name: "Pricing", path: "/Pricing" },
  { name: "All Booking", path: "/allbooking" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.4, ease: "easeOut" },
  }),
};

const Navbar = ({ countBooking }) => {
  console.log("count booking", countBooking);
  const [isOpen, setIsOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [user, setUser] = useState({});
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();
  const currentPath = location.pathname;
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setShowNavbar(currentY < lastScrollY || currentY < 100);
      setLastScrollY(currentY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/");
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/user/getUser`, {
          headers: {
            token: localStorage.getItem("token"),
          },
        });

        if (response.data.success) {
          setUser(response.data.user);
        } else {
          console.error("Failed to fetch user data");
          // navigate("/login");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        // navigate("/login");
      }
    };

    fetchUser();
  }, []);

  console.log("user", user);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-500 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      } bg-white/30 backdrop-blur-xl shadow-lg border-b border-white/20`}
    >
      <div className="hidden md:flex justify-between items-center px-10 py-4">
        {/* Logo */}
        <motion.img
          src={logo}
          alt="Logo"
          className="w-[120px] h-auto cursor-pointer"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        />

        {/* Navigation Items */}
        <ul className="flex space-x-10 text-base font-medium tracking-wide uppercase">
          {navItems.map((item, index) => {
            if (item.name === "All Booking" && user?.role !== "admin")
              return null;

            return (
              <motion.li
                key={item.name}
                custom={index + 1}
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                className={`relative cursor-pointer flex items-center gap-1 ${
                  currentPath === item.path
                    ? "text-[#b89f6d]"
                    : "text-black hover:text-[#b89f6d]"
                } transition-all duration-300`}
              >
                <Link to={item.path} className="relative group">
                  {item.name}
                  {item.name === "All Booking" && countBooking >= 0 && (
                    <span className="ml-1 bg-[#b89f6d] text-white text-xs px-2 py-1 rounded-full">
                      {countBooking}
                    </span>
                  )}
                  <span
                    className={`absolute bottom-[-2px] left-0 h-[2px] bg-[#b89f6d] transition-all duration-300 ${
                      currentPath === item.path
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              </motion.li>
            );
          })}
        </ul>

        {/* Auth Buttons */}
        {!isLoggedIn ? (
          <div className="flex items-center gap-3">
            <Link to="/login">
              <button className="px-5 py-2 border border-black text-black rounded-xl hover:bg-black hover:text-white transition duration-300">
                Login
              </button>
            </Link>
            <Link to="/signup">
              <button className="px-5 py-2 bg-[#b89f6d] text-white rounded-xl hover:brightness-110 transition duration-300">
                Signup
              </button>
            </Link>
          </div>
        ) : (
          <button
            onClick={handleLogout}
            className="px-5 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition duration-300"
          >
            Logout
          </button>
        )}
      </div>

      {/* Mobile Header */}
      <div className="md:hidden flex justify-between items-center px-4 py-3">
        <img src={logo} alt="Logo" className="w-[100px]" />
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-black text-3xl"
        >
          {isOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <motion.ul
        className={`md:hidden overflow-hidden transition-all duration-500 bg-white/30 backdrop-blur-xl ${
          isOpen ? "max-h-[300px] py-4" : "max-h-0 py-0"
        } flex flex-col items-center space-y-4`}
        initial={false}
        animate={isOpen ? "open" : "closed"}
      >
        {navItems.map((item) => {
          if (item.name === "All Booking" && user?.role !== "admin")
            return null;

          return (
            <li
              key={item.name}
              className={`uppercase font-semibold text-base flex items-center gap-2 ${
                currentPath === item.path
                  ? "text-[#b89f6d]"
                  : "text-black hover:text-[#b89f6d]"
              } transition duration-300`}
              onClick={() => setIsOpen(false)}
            >
              <Link to={item.path}>
                {item.name}
                {item.name === "All Booking" && countBooking > 0 && (
                  <span className="ml-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {countBooking}
                  </span>
                )}
              </Link>
            </li>
          );
        })}

        {!isLoggedIn ? (
          <>
            <Link to="/login">
              <button className="mt-2 px-5 py-2 border border-black rounded-xl hover:bg-black hover:text-white transition duration-300">
                Login
              </button>
            </Link>
            <Link to="/signup">
              <button className="mt-2 px-5 py-2 bg-[#b89f6d] text-white rounded-xl hover:brightness-110 transition duration-300">
                Signup
              </button>
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="mt-2 px-5 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition duration-300"
          >
            Logout
          </button>
        )}
      </motion.ul>
    </motion.nav>
  );
};

export default Navbar;

// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";

// import logo from "./photos/logowhite.png";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="w-full bg-[url('/bg-pattern.jpg')] bg-cover bg-center shadow-md border-b border-gray-200 font-[serif]">
//       <div className="max-w-7xl mx-auto px-6 md:px-12 py-3 flex items-center justify-between">
//         {/* Logo */}
//         <Link to="/" className="flex items-center gap-3">
//           <img src={logo} alt="Logo" className="w-16 h-16 object-contain rounded-xl border" />
//         </Link>

//         {/* Center Branding */}
//         <div className="hidden md:flex flex-col items-center text-center">
//           <h1 className="text-3xl font-semibold tracking-wide">CineBuddy</h1>
//           <span className="text-sm italic text-gray-600">Timeless. Heartfelt. Kaarigar</span>
//         </div>

//         {/* Icons */}

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-2xl text-black ml-4"
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           {isOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
//         </button>
//       </div>

//       {/* Navigation Links */}
//       <div className="border-t border-gray-300">
//         <ul className="flex flex-wrap justify-center py-3 gap-6 text-lg text-gray-800 font-medium tracking-wide">
//           {["Home", "Categories", "Kaarigar Original", "SHOP", "The Journey", "CONTACT"].map(
//             (item, idx) => (
//               <li key={idx}>
//                 <Link to={`/${item.replace(/\s+/g, "").toLowerCase()}`} className="hover:text-[#c4a76d] transition">
//                   {item}
//                 </Link>
//               </li>
//             )
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
