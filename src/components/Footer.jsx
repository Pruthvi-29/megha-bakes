import React from 'react';
import { Cake, Heart, Instagram, Facebook, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contactInfo } from '../data/mockData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Cake className="w-8 h-8 text-rose-400" />
              <span className="text-2xl font-bold">Megha Bakes</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Crafting delicious memories one cake at a time. Fresh, homemade, and made with love.
            </p>
            <div className="flex gap-4">
              <a 
                href={`https://instagram.com/${contactInfo.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-full hover:bg-rose-400 transition-all duration-300 hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href={`https://facebook.com/${contactInfo.facebook}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-full hover:bg-rose-400 transition-all duration-300 hover:scale-110"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href={`mailto:${contactInfo.email}`}
                className="bg-white/10 p-3 rounded-full hover:bg-rose-400 transition-all duration-300 hover:scale-110"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-400 hover:text-rose-400 transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/#menu" className="text-gray-400 hover:text-rose-400 transition-colors duration-300">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="text-gray-400 hover:text-rose-400 transition-colors duration-300">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-rose-400 transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-gray-400">
              <li>{contactInfo.phone}</li>
              <li>{contactInfo.email}</li>
              <li className="text-sm">{contactInfo.address}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} Megha Bakes. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center gap-2">
              Made with <Heart className="w-4 h-4 fill-rose-400 text-rose-400" /> for cake lovers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

