import React, { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Listing from "./pages/Listing";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import Contact from "./pages/Contact";
import PropertyDetails from "./pages/PropertyDetails";
import MyBookings from "./pages/MyBookings";
import AgencyReg from "./components/AgencyReg";
import { useAppContext } from "./context/AppContext";

import Slidebar from "./components/owner/Slidebar";
import Dashboard from "./pages/owner/Dashboard";
import AddProperty from "./pages/owner/AddProperty";
import ListProperty from "./pages/owner/ListProperty";

const App = () => {
  const { ShowAgencyReg } = useAppContext();

  const [active, setActive] = useState(false);
  const [menuOpened, setMenuOpened] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (location.pathname === "/") {
        setActive(window.scrollY > 10);
      } else {
        // Always consider header "active" on internal pages
        setActive(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // run once to set initial active state
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [location.pathname]); // <- correct dependency

  return (
    <main>
      <Header
        active={active}
        menuOpened={menuOpened}
        setMenuOpened={setMenuOpened}
        showSearch={showSearch}
        setShowSearch={setShowSearch}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/listing" element={<Listing />} />
        <Route path="/listing/:id" element={<PropertyDetails />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/my-bookings" element={<MyBookings />} />

        {/* Agency registration page */}
        <Route path="/agency-register" element={<AgencyReg />} />

        {/* ---------- Owner routes (nested) ---------- */}
        <Route path="/owner" element={<Slidebar />}>
          {/* /owner -> Dashboard */}
          <Route index element={<Dashboard />} />
          {/* /owner/add-property */}
          <Route path="add-property" element={<AddProperty />} />
          {/* /owner/list-property */}
          <Route path="list-property" element={<ListProperty />} />
        </Route>

        {/* ---------- Admin routes (hidden from navbar) ---------- */}
        <Route path="/admin" element={<Slidebar />}>
          <Route index element={<Dashboard />} />
          <Route path="add-property" element={<AddProperty />} />
          <Route path="list-property" element={<ListProperty />} />
        </Route>
      </Routes>

      <Footer />
    </main>
  );
};

export default App;
