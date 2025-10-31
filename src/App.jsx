import { useEffect, useState } from "react";

import "./App.css";
import { Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import PNF from "./components/PNF";
import Contacts from "./pages/Contacts";
import Career from "./pages/Career";
import Allbooks from "./pages/Allbooks";
import Admincareers from "./Admin/Admin/Pages/Admincareers";
import Adminhome from "./Admin/Admin/Pages/Adminhome";
import Adminsettings from "./Admin/Admin/Pages/Adminsettings";
import Adminbook from "./Admin/Admin/Pages/Adminbook";
import Profile from "./pages/Profile";
import ViewBooks from "./pages/ViewBooks";
import PaymentSucess from "./components/PaymentSucess";
import PaymentFailure from "./components/PaymentFailure";

function App() {
  const [isShowLanding, setisShowLanding] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setisShowLanding(true);
    }, 5000);
  }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={isShowLanding ? <Landing /> : <Loader />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth insideRegister={true} />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/career" element={<Career />} />
        <Route path="/my-books" element={<Allbooks />} />
        {/* route params */}
        <Route path="/view-books/:id" element={<ViewBooks />} />

        <Route path="/admin-books" element={<Adminbook />} />
        <Route path="/admin-careers" element={<Admincareers />} />
        <Route path="/admin-home" element={<Adminhome />} />
        <Route path="/admin-settings" element={<Adminsettings />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/payment-success" element={<PaymentSucess />} />
        <Route path="/payment-failed" element={<PaymentFailure />} />

        <Route path="*" element={<PNF />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
