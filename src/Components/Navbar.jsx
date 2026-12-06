import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const navItems = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'Projects', to: 'projects' },
  { name: 'Contact', to: 'contact' },
];

const NAV_SCROLL_PROPS = {
  smooth: 'easeInOutCubic',
  offset: -60,
  isDynamic: true,
  duration: (distance) => Math.min(850, Math.max(450, Math.abs(distance) * 0.35)),
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.13,
      duration: 0.3,
      ease: 'easeOut',
    },
  }),
};

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  
  // Refs for menu and button to detect clicks outside
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      // Check if the click is outside of the menu and button
      if (
        menuRef.current && !menuRef.current.contains(e.target) &&
        buttonRef.current && !buttonRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? isDarkMode 
            ? 'bg-gray-900/90 backdrop-blur-md shadow-lg' 
            : 'bg-[#f0f0f0] shadow-xl bg-opacity-[0.95]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`text-3xl font-bold font-['Poppins'] ${isDarkMode ? 'text-blue-600' : 'text-[#00B7FF]'}`}
          >
            <Link to="home" {...NAV_SCROLL_PROPS} className="cursor-pointer">
              Portfolio
            </Link>
          </motion.div>
          {/* Hamburger Menu for Mobile */}
          <div className="md:hidden">
            <motion.button
              ref={buttonRef} // Attach ref to the button
              onClick={toggleMenu}
              className={`focus:outline-none ${isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-[#00B7FF]'}`}
              initial={{ scale: 1 }}
              animate={{ scale: menuOpen ? 1.2 : 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 10 }}
            >
              {menuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </motion.button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.to}
                  spy={true}
                  {...NAV_SCROLL_PROPS}
                  className={`cursor-pointer px-4 py-2 rounded-md text-lg font-medium transition-all duration-300 font-['Poppins'] ${
                    isDarkMode ? 'hover:text-blue-400' : 'text-black hover:text-[#00B7FF]'
                  }`}
                  activeClass={isDarkMode ? "text-blue-500 font-semibold" : "text-[#00B7FF] font-semibold"}
                >
                  {item.name}
                </Link>
              ))}
              <button
                onClick={toggleTheme}
                className={`flex items-center justify-center p-2 rounded-full transition-colors duration-300 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
              >
                {isDarkMode ? (
                  <Sun className="w-6 h-6 text-white-400" />
                ) : (
                  <Moon className="w-6 h-6 text-black" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <motion.div
            ref={menuRef} // Attach ref to the menu
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={`md:hidden px-4 py-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-900/95 text-white' : 'bg-white/95 text-black'}`}
          >
            <button onClick={toggleTheme} className="mb-4">
              {isDarkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
            </button>

            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                custom={index}
              >
                <Link
                  to={item.to}
                  spy={true}
                  {...NAV_SCROLL_PROPS}
                  onClick={() => setMenuOpen(false)}
                  className={`block py-2 text-lg font-medium transition-all duration-300 font-['Poppins'] ${isDarkMode ? 'hover:text-blue-400' : 'hover:text-[#00B7FF]'}`}
                  activeClass={isDarkMode ? "text-blue-500 font-semibold" : "text-[#00B7FF] font-semibold"}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}

export default Navbar;
