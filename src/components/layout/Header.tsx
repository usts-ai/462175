import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { name: 'Dashboard', href: '#dashboard' },
    { name: 'Marketplace', href: '#marketplace' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Sandbox', href: '#sandbox' },
    { name: 'Formations', href: '#formations' },
  ];

  const menuVariants = {
    open: { 
      opacity: 1, 
      height: 'auto',
      transition: { 
        duration: 0.3,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }
    },
    closed: { 
      opacity: 0, 
      height: 0,
      transition: { 
        duration: 0.3,
        staggerChildren: 0.05,
        staggerDirection: -1,
        when: "afterChildren"
      }
    }
  };

  const itemVariants = {
    open: { y: 0, opacity: 1 },
    closed: { y: -20, opacity: 0 }
  };

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'py-2 bg-[#007BFF]/95 shadow-lg backdrop-blur-sm' : 'py-4 bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              InvestIA
            </h1>
            <div className="ml-2 px-2 py-1 bg-blue-700 rounded text-xs uppercase text-white font-bold">
              Beta
            </div>
          </motion.div>

          {/* Navigation Desktop */}
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:flex space-x-8 items-center"
          >
            {navLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                className="text-white hover:text-blue-200 transition-colors relative group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {link.name}
                <motion.span 
                  className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-300 group-hover:w-full transition-all duration-300"
                  whileHover={{ width: '100%' }}
                />
              </motion.a>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="ml-6 bg-white text-blue-700 px-4 py-2 rounded-md font-semibold hover:bg-blue-50 transition-colors"
            >
              Connexion
            </motion.button>
          </motion.nav>

          {/* Hamburger Menu for Mobile */}
          <div className="md:hidden">
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial="closed"
          animate={menuOpen ? "open" : "closed"}
          variants={menuVariants}
          className="md:hidden overflow-hidden mt-2"
        >
          <div className="flex flex-col space-y-3 py-4 bg-[#007BFF]/95 backdrop-blur-sm rounded-lg shadow-xl">
            {navLinks.map((link, index) => (
              <motion.a
                key={index}
                variants={itemVariants}
                href={link.href}
                className="px-4 py-2 text-white hover:bg-blue-600 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </motion.a>
            ))}
            <motion.div variants={itemVariants} className="px-4 pt-2">
              <button className="w-full bg-white text-blue-700 px-4 py-2 rounded-md font-semibold hover:bg-blue-50 transition-colors">
                Connexion
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </header>
  );
};

export default Header;
