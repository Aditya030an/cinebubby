import React, {useEffect, useState} from "react";
import { useLocation  , useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";


const API_URL = import.meta.env.VITE_APP_API_URL || "http://localhost:8080";
const Booking = ({activeTab , setCountBooking}) => {

  const navigate = useNavigate();

  const location = useLocation();
  const [userData , setUserData] = useState(null);

  const [dateTime  ,setDateTime] = useState("");
  const [city , setCity] = useState("");
  const [locationName , setLocationName] = useState("");

  const [isLoading , setIsLoading] = useState(false);
  

  const { state:plan } = location;

  console.log("Booking Page Active Tab:", activeTab);
  console.log("Booking Page Plan:", plan);

    const sideLinks = [
      { label: "Wedding Shoot", link: "/pricing"},
      { label: "Pre-wedding Shoot", link: "/pricing"},
      { label: "Product / Food Shoot", link: "/Productfood"},
      { label: "Fashion Model Shoot", link: "/Fashionmodel" },
      { label: "Interior Shoot", link: "/Interiorphotography"},
      { label: "Maternity Shoot", link: "/Maternity" },
      { label: "Baby Shoot", link: "/Babyshoot" },
    ];

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/user/getUser` , {
          headers: {
             token: localStorage.getItem("token"),
          },
        });
        console.log("User Data:", response.data);
        if (!response.data.success) {
          console.error("Failed to fetch user data");
          return;
        }
        // Assuming the user data is in response.data.user
        console.log("User Data:", response.data.user);
        setUserData(response.data.user);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };
    fetchUserData();
  }, [location]);

 const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  const data = {
    userId: userData?._id,
    bookingType: activeTab,
    plan,
    dateTime,
    city,
    location: locationName,
  };

  try {
    const response = await axios.post(
      `${API_URL}/api/booking/createBooking`,
      data,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    if (response?.data?.success) {
      toast.success("Booking created successfully!");
      
      // Reset form fields
      setDateTime("");
      setCity("");
      setLocationName("");
      setUserData(null);

      setCountBooking(prevCount => prevCount + 1); // Increment booking count

      // Redirect based on activeTab
      const lowerTab = activeTab.toLowerCase();
      const match = sideLinks.find(link => link.label.toLowerCase() === lowerTab);
      if (match) {
        navigate(match.link);
      }
    } else {
      toast.error("Failed to create booking. Try again.");
    }

    console.log("Booking Response:", response.data);
  } catch (error) {
    console.error("Error creating booking:", error);
    toast.error("An error occurred. Please try again.");
  } finally {
    setIsLoading(false);
  }
};


  // const data = localStorage.getItem("");

  return (
    <div className="bg-gray-50 min-h-screen px-6 md:px-20 pt-32 pb-20 text-black font-[Inter]">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold mb-2">
          Booking<span className="text-red-500">.</span>
        </h1>
        <p className="text-gray-500 mb-12">
          Enter your details quickly ⚡, and reserve your slot.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left: Wedding Plan */}
          <div className="bg-white shadow-md rounded-2xl p-6 space-y-4">
            <h2 className="text-sm font-bold text-gray-600">{activeTab?.toUpperCase()} PLAN:</h2>
            <h3 className="text-2xl font-extrabold">
              {plan?.title}
              <span className="text-red-500">.</span>
            </h3>
            <p className="text-gray-500 text-sm">{plan?.extras}</p>

            <ul className="list-disc ml-5 text-gray-700 text-sm space-y-1">
              {plan?.features?.map((f, i) => (
                <li key={i}> {f}</li>
              ))}
            </ul>

            <p className="text-sm text-gray-600">
              Full Frame Cameras, Prime and Wide Lenses, Gimbal, and Lights
            </p>

            <div>
              <p className="text-red-600 font-semibold text-sm">Starts at:</p>
              {/* <p className="text-lg line-through text-gray-400">₹ 1,80,000</p> */}
              <p className="text-2xl font-bold"> {plan?.newPrice}</p>
              <button className="mt-3 text-blue-500 text-sm border border-blue-500 px-3 py-1 rounded-md hover:bg-blue-50 transition">
                * Select your city to check price
              </button>
            </div>
          </div>

          {/* Right: Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <h3 className="text-xl font-semibold mb-2">
              Tell us about you and your plan 🤔:
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="First Last"
                value={userData?.name || ""}
                readOnly
                className="w-full border border-gray-300 rounded-lg p-3 placeholder-gray-400 focus:outline-none focus:border-red-500"
              />
              <input
                type="email"
                placeholder="name@email.com"
                value={userData?.email || ""}
                readOnly
                className="w-full border border-gray-300 rounded-lg p-3 placeholder-gray-400 focus:outline-none focus:border-red-500"
              />
              <div className="w-full">
                <label className="block text-sm font-medium text-black">
                  Mobile <span className="text-red-500">WhatsApp Number</span>
                </label>
                <input
                  type="text"
                  placeholder="91999xxxxx99"
                  value={userData?.phoneNumber || ""}
                  readOnly
                  className="w-full border border-gray-300 rounded-lg p-3 placeholder-gray-400 focus:outline-none focus:border-red-500"
                />
              </div>
              <div className="w-full">
                <label className="block text-sm font-medium text-black">
                  Time of Shoot
                </label>
                <input
                  type="datetime-local"
                  value={dateTime}
                  onChange={(e) => setDateTime(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 text-gray-500 focus:outline-none focus:border-red-500"
                />
              </div>
              <div className="w-full">
                <label className="block text-sm font-medium text-black">
                  City <span className="text-red-500">Verify Price Change</span>
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 text-gray-500 focus:outline-none focus:border-red-500"
                >
                  <option>Select a City</option>
                  <option>Mumbai</option>
                  <option>Delhi</option>
                  <option>Indore</option>
                </select>
              </div>
              <div className="w-full">
                <label className="block text-sm font-medium text-black">
                  Location <span className="text-red-500">Where to meet?</span>
                </label>
                <input
                  type="text"
                  placeholder="Hotel / Apartment / Street"
                  value={locationName}
                  onChange={(e) => setLocationName(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 placeholder-gray-400 focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{ cursor: isLoading ? "not-allowed" : "pointer" }}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl text-base font-semibold transition"
            >
              {
                isLoading ? "Loading..."  : " Proceed to Pay"
              }
             
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Booking;
