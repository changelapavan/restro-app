
import React, { useEffect, useState } from 'react';
import logo from '../assets/logo.svg';
import { navLinks } from '../assets/data';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
      function handleScroll(){
        setScrolled(window.scrollY)
      }

      addEventListener('scroll', handleScroll)

      return () => removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed absolute top-0 left-0 z-20 min-w-screen shadow-md mx-auto px-4 sm:px-6 lg:px-8 ${scrolled ? 'bg-white/70 backdrop-blur-md' : 'bg-transparent'}`}>
      {/* <div className="> */}

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div className="shrink-0">
            <a href="#">
              <img
                src={logo}
                alt="logo"
                className="w-32 sm:w-36"
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 font-medium hover:text-orange-500 transition duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Book Table Button */}
          <div className="hidden md:block">
            <a
              href="#booking-process"
              className="bg-orange-500 text-white px-5  py-3 rounded-full font-medium hover:bg-orange-600 transition duration-300"
            >
              Book a table
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-3xl text-gray-800 focus:outline-none"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? '✕' : '☰'}
          </button>

        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden flex flex-col items-center gap-5 py-6 border-t border-gray-200">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-700 font-medium hover:text-orange-500 transition"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#booking-step"
              onClick={() => setIsOpen(false)}
              className="bg-orange-500 text-white px-6 py-3 rounded-full font-medium hover:bg-orange-600 transition"
            >
              Book a table
            </a>

          </div>
        )}

      {/* </div> */}
    </nav>
  );
};

export default Navbar;
