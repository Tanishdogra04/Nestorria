import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { assets } from '../assets/data'
import Navbar from './Navbar'
import { useUser, useClerk, UserButton } from '@clerk/clerk-react'
import { useAppContext } from '../context/AppContext'

const Header = () => {
  const [active, setActive] = useState(false)
  const [menuOpened, setMenuOpened] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const location = useLocation()
  const { navigate, user } = useAppContext();

  const { isSignedIn } = useUser()
  const { openSignIn } = useClerk()

  // 📘 Booking Icon
  const BookingIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-secondary"
    >
      <path d="M15 12h-5" />
      <path d="M15 8h-5" />
      <path d="M19 17V5a2 2 0 0 0-2-2H4" />
      <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
    </svg>
  )

  // 🧭 Scroll header background behavior
  useEffect(() => {
    const handleScroll = () => {
      if (location.pathname === '/') {
        setActive(window.scrollY > 10)
      } else {
        setActive(true)
      }
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  // 📱 Auto-close menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && menuOpened) setMenuOpened(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [menuOpened])

  const toggleMenu = () => setMenuOpened(prev => !prev)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        active ? 'bg-white py-3 shadow-md' : 'py-4'
      }`}
    >
      <div className="max-padd-container">
        <div className="flexBetween">
          {/* 🏠 Logo */}
          <Link to="/" className="flex flex-1 items-center">
            <img
              src={assets.logoImg}
              alt="Logo"
              className={`${!active && 'invert'} h-11 transition-all`}
            />
          </Link>

          {/* 🌐 Navbar */}
          <Navbar
            setMenuOpened={setMenuOpened}
            active={active}
            containerStyles={`${
              menuOpened
                ? 'flex flex-col gap-y-8 fixed top-16 right-6 p-5 bg-white shadow-md w-52 ring-1 ring-slate-900/5 rounded-xl z-50'
                : 'hidden lg:flex gap-x-5 xl:gap-x-10 medium-15 p-1'
            }`}
          />

          {/* 🔍 Search + User Controls */}
          <div className="flex items-center gap-x-4 sm:gap-x-6 flex-1 justify-end">
            {/* ===== Add "Register Agency" to the LEFT of the search (only on large screens) ===== */}
            {isSignedIn && (
              <NavLink
                to="/agency-register"
                onClick={() => {
                  setMenuOpened(false);
                  window.scrollTo(0, 0);
                }}
                className={({ isActive }) =>
                  `
                  hidden lg:inline-flex relative px-3 py-2 uppercase text-sm font-semibold transition-all duration-200
                  ${
                    active
                      ? 'text-gray-800 hover:text-yellow-400'
                      : 'lg:text-white lg:hover:text-yellow-400 text-gray-800 hover:text-yellow-400'
                  }
                  ${
                    isActive
                      ? 'after:content-[""] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-yellow-400'
                      : ''
                  }
                  `
                }
              >
                Register Agency
              </NavLink>
            ) }

            {/* 🔍 Searchbar */}
            <div className="relative hidden xl:flex items-center">
              <div
                className={`transition-all duration-300 ease-in-out ring-1 ring-slate-900/10 rounded-full overflow-hidden ${
                  active ? 'bg-secondary/10' : 'bg-white'
                } ${
                  showSearch
                    ? 'w-[266px] px-4 py-2 opacity-100'
                    : 'w-11 px-0 py-0 opacity-0'
                }`}
              >
                <input
                  type="text"
                  placeholder="Search your property"
                  className="w-full text-sm outline-none placeholder:text-gray-400 pr-10 bg-transparent"
                />
              </div>
              <button
                onClick={() => setShowSearch(prev => !prev)}
                className={`absolute right-0 p-[8px] rounded-full ring-1 ring-slate-900/10 z-10 ${
                  active ? 'bg-secondary/10' : 'bg-primary'
                }`}
                aria-label="Toggle search"
              >
                <img src={assets.search} alt="Search Icon" />
              </button>
            </div>

            {/* ☰ Mobile Menu Toggle (always before user icon) */}
            <button
              onClick={toggleMenu}
              className="lg:hidden cursor-pointer"
              aria-label="Toggle menu"
            >
              <img
                src={menuOpened ? assets.close : assets.menu}
                alt="Menu Icon"
                className={`${!active && 'invert'} w-6 h-6`}
              />
            </button>

            {/* 👤 User Actions */}
            {isSignedIn ? (
              <UserButton
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    avatarBox:
                      'h-48 w-48 sm:h-19 sm:w-19 lg:h-48 lg:w-48 rounded-full',
                  },
                }}
              >
                <UserButton.MenuItems>
                  <UserButton.Link
                    label="My Bookings"
                    href="/my-bookings"
                    labelIcon={<BookingIcon />}
                  />
                </UserButton.MenuItems>
              </UserButton>
            ) : (
              <button
                onClick={() => openSignIn({})}
                className="btn-secondary flexCenter gap-2 rounded-full px-4 py-2 hover:bg-secondary/20 transition-colors"
              >
                Login
                <img src={assets.user} alt="User Icon" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
