import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const API_URL = import.meta.env.VITE_APP_API_URL || "http://localhost:8080";

const initialCards = [
  { name: "Wedding Shoot", bookingType: "Wedding Shoot", count: 0, price: 0 },
  {
    name: "Pre-wedding Shoot",
    bookingType: "Pre-wedding Shoot",
    count: 0,
    price: 0,
  },
  {
    name: "Product / Food Shoot",
    bookingType: "Product / Food Shoot",
    count: 0,
    price: 0,
  },
  {
    name: "Fashion Model Shoot",
    bookingType: "Fashion Model Shoot",
    count: 0,
    price: 0,
  },
  { name: "Interior Shoot", bookingType: "Interior Shoot", count: 0, price: 0 },
  {
    name: "Maternity Shoot",
    bookingType: "Maternity Shoot",
    count: 0,
    price: 0,
  },
  { name: "Baby Shoot", bookingType: "Baby Shoot", count: 0, price: 0 },
];

const AllBooking = ({setCountBooking}) => {
  const [cards, setCards] = useState(initialCards);
  const [allBooking, setAllBooking] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const navigate = useNavigate();
  const [showCard, setShowCard] = useState(false);
  const [filterData, setFilterData] = useState([]);

  const [user , setUser] = useState({});

  useEffect(()=>{
    const fetchUser = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/user/getUser`, {
          headers: {
            token: localStorage.getItem("token"),
          },
        });

        if (response.data.success) {
          setUser(response.data.user);
          if( response.data.user.role !== "admin") {
            toast.error("Unauthorized access");
            navigate("/login");
          }
        } else {
          console.error("Failed to fetch user data");
          navigate("/login");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        navigate("/login");
      }
    };

    fetchUser();
  }, []); 


  useEffect(() => {
    const fetchAllBookings = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/api/booking/getAllBookings`,
          {
            headers: {
              token: localStorage.getItem("token"),
            },
          }
        );

        if (!response.data.success) {
          console.error("Failed to fetch bookings");
          return;
        }

        const bookings = response.data.bookings;
        setCountBooking(bookings.length);
        console.log("booking index", bookings);
        setAllBooking(bookings);

        const updatedCards = initialCards.map(card => ({ ...card }));

        let overallCount = 0;
        let overallPrice = 0;

        bookings.forEach((booking) => {
          const bookingType = booking?.bookingType;

          const cardIndex = updatedCards.findIndex(
            (card) => card?.bookingType === bookingType
          );

          console.log("card index", cardIndex);
          if (cardIndex === -1) return; // Skip unknown bookingType

          const priceStr = booking.plan?.newPrice || "0";
          const price = parseInt(priceStr.replace(/[₹,]/g, "").trim()) || 0;

          updatedCards[cardIndex].count += 1;
          updatedCards[cardIndex].price += price;

          overallCount += 1;
          overallPrice += price;
        });

        setCards(updatedCards);
        setTotalCount(overallCount);
        setTotalPrice(overallPrice);
      } catch (error) {
        console.error("Error fetching bookings:", error);
      }
    };

    fetchAllBookings();
  }, []);

  const handleCardClick = (bookingType) => {
    console.log("Clicked card for booking type:", bookingType);
    setShowCard(true);
    const filteredBookings = allBooking.filter(
      (card) => card.bookingType === bookingType
    );
    if(filteredBookings.length === 0) {
      toast.error("No bookings found for this type:", bookingType);
      setShowCard(false);
    }
    setFilterData(filteredBookings);
  };

  console.log("All booking", allBooking);
  console.log("filter data", filterData);

  if(user.role !== "admin") {
    return (
      <div className="px-5 mt-40">
        <h1 className="text-5xl font-medium font-serif">Unauthorized Access</h1>
      </div>
    );
  }

  return (
    <div className="px-5 mt-40">
      {/* Header and total stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <h1 className="text-5xl font-medium font-serif">All Bookings</h1>
        <div className="text-xl font-medium mt-4 md:mt-0">
          <p>
            Total Bookings: <span className="font-bold">{totalCount}</span>
          </p>
          <p>
            Total Revenue:{" "}
            <span className="text-green-700 font-bold">
              ₹{totalPrice.toLocaleString()}
            </span>
          </p>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {cards.map((card, index) => {
          // Define an array of card colors
          const colors = [
            "bg-pink-100",
            "bg-blue-100",
            "bg-green-100",
            "bg-yellow-100",
            "bg-purple-100",
            "bg-red-100",
            "bg-indigo-100",
          ];
          const cardColor = colors[index % colors.length];

          return (
            <div
              key={card.bookingType}
              className={`border ${cardColor} p-5 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition`}
              onClick={() => handleCardClick(card.bookingType)}
            >
              <h2 className="text-xl font-semibold">{card.name}</h2>
              <p className="text-gray-600">Bookings: {card.count}</p>
              <p className="text-green-600">
                Total Price: ₹{card.price.toLocaleString()}
              </p>
            </div>
          );
        })}
      </div>

     {showCard && filterData.length > 0 && (
  <div className="fixed inset-0 bg-white z-50 p-6 overflow-y-auto">
    {/* Header */}
    <div className="flex justify-between items-center mb-6 border-b pb-3">
      <h2 className="text-4xl font-serif font-semibold text-[#4B3F2F]">
        {filterData[0]?.bookingType} Bookings
      </h2>
      <button
        onClick={() => setShowCard(false)}
        className="text-2xl hover:text-red-600 transition"
        title="Close"
      >
        ❌
      </button>
    </div>

    <div className="space-y-10">
  {/* Group by Plan Title */}
  {Object.entries(
    filterData.reduce((acc, booking) => {
      const planTitle = booking.plan?.title || "Unknown Plan";
      if (!acc[planTitle]) acc[planTitle] = [];
      acc[planTitle].push(booking);
      return acc;
    }, {})
  ).map(([planTitle, bookings], groupIndex) => (
    <div key={groupIndex} className="bg-white rounded-xl shadow-md border border-gray-200">
      {/* Plan Title Header */}
      <div className="bg-gradient-to-r from-yellow-100 to-yellow-200 p-4 rounded-t-xl border-b border-yellow-300">
        <h2 className="text-2xl font-semibold text-[#6B4E2F] font-serif">{planTitle}</h2>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto text-sm text-left text-gray-700">
          <thead className="bg-yellow-100 border-b border-yellow-300">
            <tr>
              <th className="px-4 py-3">S.No</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Extras</th>
              <th className="px-4 py-3">Features</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <tr
                key={booking._id}
                className="hover:bg-yellow-50 transition duration-300 border-b"
              >
                <td className="px-4 py-3 font-medium">{index + 1}</td>
                <td className="px-4 py-3">
                  {new Date(booking.dateTime).toLocaleString()}
                </td>
                <td className="px-4 py-3">{booking.city}</td>
                <td className="px-4 py-3">{booking.location}</td>
                <td className="px-4 py-3 text-green-700 font-semibold">
                  {booking.plan?.newPrice || "₹0"}
                </td>
                <td className="px-4 py-3">{booking.plan?.extras}</td>
                <td className="px-4 py-3">
                  <ul className="list-disc ml-4">
                    {booking.plan?.features?.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  ))}
</div>

  </div>
)}

    </div>
  );
};

export default AllBooking;
