import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cake, Menu, X } from 'lucide-react';
import { Button } from './ui/button';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/#menu' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' }
  ];

  const handleMenuClick = (path) => {
    if (path === '/#menu') {
      if (location.pathname === '/') {
        document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = '/#menu';
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <Cake className={`w-8 h-8 transition-colors duration-300 ${
                isScrolled ? 'text-rose-400' : 'text-rose-300'
              } group-hover:text-rose-500`} />
              <span className={`text-2xl font-bold transition-colors duration-300 ${
                isScrolled ? 'text-gray-800' : 'text-gray-800'
              }`}>
                Megha Bakes
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                link.path === '/#menu' ? (
                  <button
                    key={link.name}
                    onClick={() => handleMenuClick(link.path)}
                    className={`text-lg font-medium transition-colors duration-300 hover:text-rose-500 ${
                      isScrolled ? 'text-gray-700' : 'text-gray-800'
                    }`}
                  >
                    {link.name}
                  </button>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`text-lg font-medium transition-colors duration-300 hover:text-rose-500 ${
                      location.pathname === link.path 
                        ? 'text-rose-500' 
                        : isScrolled ? 'text-gray-700' : 'text-gray-800'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              ))}
              <Button 
                className="bg-rose-400 hover:bg-rose-500 text-white rounded-full px-6 shadow-md hover:shadow-lg transition-all duration-300"
                asChild
              >
                <Link to="/contact">Order Now</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-800" />
              ) : (
                <Menu className="w-6 h-6 text-gray-800" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="fixed top-0 right-0 bottom-0 w-64 bg-white shadow-xl p-6 pt-20">
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                link.path === '/#menu' ? (
                  <button
                    key={link.name}
                    onClick={() => handleMenuClick(link.path)}
                    className="text-lg font-medium text-gray-700 hover:text-rose-500 transition-colors duration-300 text-left"
                  >
                    {link.name}
                  </button>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-lg font-medium transition-colors duration-300 ${
                      location.pathname === link.path 
                        ? 'text-rose-500' 
                        : 'text-gray-700 hover:text-rose-500'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              ))}
              <Button 
                className="bg-rose-400 hover:bg-rose-500 text-white rounded-full shadow-md mt-4"
                asChild
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Link to="/contact">Order Now</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;


