import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = ({ setMenuOpened, containerStyles, active }) => {
  const navLinks = [
    { path: '/', title: 'Home' },
    { path: '/listing', title: 'Listing' },
    { path: '/blog', title: 'Blog' },
    { path: '/contact', title: 'Contact' }
  ];

  return (
    <nav className={containerStyles}>
      {navLinks.map((link) => (
        <NavLink
          key={link.title}
          to={link.path}
          onClick={() => {
            setMenuOpened(false);
            window.scrollTo(0, 0);
          }}
          className={({ isActive }) =>
            `
            relative px-3 py-2 uppercase text-sm font-semibold transition-all duration-200 
            ${
              // ✅ Condition:
              // For large screens, switch color based on scroll
              // For small screens (menuOpened true), always gray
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
          {link.title}
        </NavLink>
      ))}
    </nav>
  );
};

export default Navbar;
