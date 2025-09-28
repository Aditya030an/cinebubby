


import React , {useState} from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './Component/navbar.jsx';
import Home from './Component/Home';
import Services from './Component/Services.jsx';
import About from './Component/About.jsx';
import Contact from './Component/Contact.jsx';
import Login from './Component/Login.jsx';
import SignUp from './Component/SignUp.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ForgotPassword from './Component/ForgotPassword.jsx';
import Pricing from "./Component/Pricing.jsx"
import Productfood from "./Component/Productfood.jsx"
import Fashionmodel from "./Component/Fashionmodel.jsx"
import Maternity from "./Component/Maternity.jsx"
import Interiorphotography from "./Component/Interiorphotography.jsx"
import Babyshoot from "./Component/Babyshoot.jsx"
import Booking  from "./Component/Booking.jsx"
import Wedding  from "./Component/Wedding.jsx"
import AllBooking from './Component/AllBooking.jsx';
function App() {

  const [activeTab, setActiveTab] = useState("Wedding Shoot");
  const [countBooking , setCountBooking] = useState(0);

  return (
    <Router>
      <div>

        <Navbar countBooking={countBooking}/>
        
        {/* Define routes for Home only */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login/>}/>
          <Route path="/signup" element={<SignUp/>}/>
          <Route path="/forgotPassword" element={<ForgotPassword />} />
          <Route path="Services" element={<Services />} />
          <Route path="About" element={<About />} />
          <Route path="Contact" element={<Contact />} />
          <Route path="Pricing" element={<Pricing setActiveTab={setActiveTab}/>} />
          <Route path="Productfood" element={<Productfood setActiveTab={setActiveTab}/>} />
          <Route path="Fashionmodel" element={<Fashionmodel setActiveTab={setActiveTab}/>} />
          <Route path="Interiorphotography" element={<Interiorphotography setActiveTab={setActiveTab}/>} />
          <Route path="Maternity" element={<Maternity setActiveTab={setActiveTab}/>} />
          <Route path="Babyshoot" element={<Babyshoot setActiveTab={setActiveTab}/>} />
          <Route path="Booking" element={<Booking activeTab={activeTab} setCountBooking={setCountBooking}/>} />
          <Route path="Wedding" element={<Wedding setActiveTab={setActiveTab} />} />
          <Route path="AllBooking" element={<AllBooking setCountBooking={setCountBooking}/>} />
        </Routes>

           {/* Toast Container for notifications */}
        <ToastContainer position="top-right" autoClose={3000} pauseOnHover />
        {/* <Gallery></Gallery> */}
      </div>
    </Router>
  );
}

export default App;