import React , {useState , useEffect} from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { FaCameraRetro, FaBaby, FaHome, FaFemale, FaUtensils, FaUser, FaHeart } from "react-icons/fa";

const PremiumPricingSection = ({setActiveTab}) => {
   const navigate = useNavigate();

    const token = localStorage.getItem("token");
    console.log("token" , token);
  
    useEffect(() => {
      if(token === null || token === undefined){
        navigate("/login")
      }
    }, [token]);

  const planGrids = [
    {
      title: "Basic Plan",
      newPrice: "₹10,000",
      features: ["40 Edited Photos", "10 Countdown Photos", "All Raw Photos"],
      extras: "Photography",
    },
    {
      title: "Standard Plan",
      newPrice: "₹25,000",
      features: [
        "30 Edited Photos",
        "1 HD Video (2-3min)",
        "Save the Date Reel",
        "Drone",
        "10 Countdown Photos",
        "All Raw Photos",
      ],
      extras: "1 Day Video and Photo",
    },
    {
      title: "Premium Plan",
      newPrice: "₹45,000",
      features: [
        "40+ Edited Photos",
        "2 HD Videos (2-3min)",
        "2 Teasers",
        "Save the Date Reel",
        "Drone",
        "10 Countdown Photos",
        "All Raw Photos",
      ],
      extras: "2 Day Video and Photo",
    },
  ];

  const sideLinks = [
    { label: "Wedding Shoot", link: "/wedding", icon: <FaHeart /> },
    { label: "Pre-wedding Shoot", link: "/pricing", icon: <FaCameraRetro /> },
    { label: "Product / Food Shoot", link: "/Productfood", icon: <FaUtensils /> },
    { label: "Fashion Model Shoot", link: "/Fashionmodel", icon: <FaUser /> },
    { label: "Interior Shoot", link: "/Interiorphotography", icon: <FaHome /> },
    { label: "Maternity Shoot", link: "/Maternity", icon: <FaFemale /> },
    { label: "Baby Shoot", link: "/Babyshoot", icon: <FaBaby /> },
  ];


  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdfcfa] via-[#f8f8f8] to-[#f1f5fb] font-sans relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-150px] left-[-120px] w-[400px] h-[400px] bg-pink-300 opacity-20 blur-[160px] rounded-full z-0" />
      <div className="absolute bottom-[-150px] right-[-120px] w-[400px] h-[400px] bg-indigo-300 opacity-20 blur-[160px] rounded-full z-0" />

      {/* Sidebar */}
      <aside className="w-72 fixed top-28 left-0 h-[calc(100vh-7rem)] bg-white/20 backdrop-blur-xl shadow-xl px-8 py-12 z-30 border-r border-gray-200">
        <nav className="flex flex-col gap-6 text-base font-semibold text-gray-700">
          {sideLinks.map((item, index) => (
            <Link key={index} to={item.link} onClick={()=>{setActiveTab(item.label)}} className="group flex items-center gap-4 hover:text-pink-600 transition">
              <div className="w-11 h-11 bg-white/50 border border-gray-300 rounded-xl flex items-center justify-center shadow-sm group-hover:bg-pink-100 transition">
                {item.icon}
              </div>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="ml-72 pt-32 pb-28 px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
        <h1 className="text-6xl font-[sansation] font-bold text-gray-900 mb-4 tracking-tight leading-tight mt-10">
  Pre-wedding Shoot<span className="text-pink-500">.</span>
</h1>
          <p className="text-lg text-gray-600 font-[sansation] mb-14 leading-relaxed">
            Curated collections for every occasion — crafted with excellence and elegance.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {planGrids.map((plan, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.04, y: -5 }}
                transition={{ duration: 0.4 }}
                className="bg-white/60 border font-[sansation] border-white/30 backdrop-blur-xl rounded-3xl p-10 shadow-xl hover:shadow-2xl transition relative overflow-hidden"
              >
                <div className="mb-6">
                  <div className="flex justify-between items-start">
                    <h2 className="text-2xl font-bold text-blue-700 leading-snug">
                      {plan.title}
                    </h2>
                    <Link to="/Contact">
                      <button className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-4 py-2 rounded-xl text-sm hover:brightness-110 shadow-md">
                        Enquire
                      </button>
                    </Link>
                  </div>
                  <p className="mt-2 text-sm text-gray-600 italic">{plan.extras}</p>
                </div>

                <ul className="space-y-3 text-gray-700 text-sm font-medium">
                  {plan.features.map((f, i) => (
                    <li key={i}>• {f}</li>
                  ))}
                </ul>

                <div className="mt-6">
                  <span className="text-sm text-pink-500 font-semibold">Offer Price</span>
                  <h3 className="text-3xl font-bold text-gray-900">{plan.newPrice}</h3>
                </div>

                <Link to="/Booking" state={plan} className="mt-6 block">
                  <button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-medium hover:scale-105 transition shadow-lg">
                    Book Now
                  </button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PremiumPricingSection;