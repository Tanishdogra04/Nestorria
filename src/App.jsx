import React, { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Listing from './pages/Listing'
import Blog from './pages/Blog'
import BlogDetail from './pages/BlogDetail'
import Contact from './pages/Contact'
import PropertyDetails from './pages/PropertyDetails'


const App = () => {

  const[active, setActive] = useState(false);
  const[menuOpened, setMenuOpened] = useState(false);
  const[showSearch, setShowSearch] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (location.pathname === '/') {
        setActive(window.scrollY > 10)}
      else{
        setActive(true)} //Always stay active on another pages like contact listing etc 
      }
    window.addEventListener('scroll', handleScroll);//Run once to set initial active state
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
    },
    [location.path]);


  return (
    <main>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
      <Route path="/listing" element={<Listing />} />
      <Route path="/listing/:id" element={<PropertyDetails />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:id" element={<BlogDetail />} /> 
      <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </main>
  )
}

export default App
