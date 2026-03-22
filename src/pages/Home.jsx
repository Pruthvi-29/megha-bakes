import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cake, ChevronDown, Star, Phone, Mail, Instagram } from 'lucide-react';
import { menuItems } from '../data/mockData';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const Home = () => {
  const [expandedSection, setExpandedSection] = useState(null);

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-rose-50">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-100/80 to-rose-100/80 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1627308595171-d1b5d67129c4')`,
          }}
        ></div>
        
        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
          <div className="mb-8 inline-block animate-fade-in">
            <Cake className="w-20 h-20 text-rose-400 mx-auto mb-4" strokeWidth={1.5} />
          </div>
          <h1 className="text-7xl md:text-8xl font-bold text-gray-800 mb-6 animate-fade-in-up tracking-tight">
            Megha Bakes
          </h1>
          <p className="text-2xl md:text-3xl text-gray-700 mb-8 animate-fade-in-up-delay font-light">
            Handcrafted with Love, Baked to Perfection
          </p>
          <div className="flex gap-4 justify-center animate-fade-in-up-delay-2">
            <Button 
              size="lg" 
              className="bg-rose-400 hover:bg-rose-500 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}
            >
              View Menu
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-rose-400 text-rose-400 hover:bg-rose-50 px-8 py-6 text-lg rounded-full shadow-lg transition-all duration-300 hover:scale-105"
              asChild
            >
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
          <ChevronDown className="w-8 h-8 text-rose-400" />
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-800 mb-4">Our Delicious Menu</h2>
            <p className="text-xl text-gray-600 font-light">Freshly baked every day with premium ingredients</p>
          </div>

          {/* Bento / Whole Cakes */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Bento / Whole Cakes
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems.bentoWholeCakes.map((item) => (
                <Card key={item.id} className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-semibold text-gray-800 mb-2">{item.name}</h4>
                    <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-rose-400">{item.price}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="mt-8 bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-2xl shadow-md">
              <h4 className="text-lg font-semibold text-gray-800 mb-3">Cream Options:</h4>
              <div className="flex gap-4 flex-wrap">
                {menuItems.creamOptions.map((cream, idx) => (
                  <Badge key={idx} variant="secondary" className="px-4 py-2 text-base bg-white text-gray-700">
                    {cream.name} <span className="ml-2 text-rose-400">{cream.price}</span>
                  </Badge>
                ))}
              </div>
              <p className="mt-4 text-gray-600 italic">Customised fondant cakes also available</p>
            </div>
          </div>

          {/* Small Items */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Cupcakes, Brownies & More
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {menuItems.smallItems.map((item) => (
                <Card key={item.id} className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white">
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-semibold text-gray-800 mb-2">{item.name}</h4>
                    <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-rose-400">{item.price}</span>
                    </div>
                    {item.minOrder && (
                      <p className="text-xs text-gray-500 mt-2 italic">{item.minOrder}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Specialty Boxes */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Specialty Dessert Boxes
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems.specialtyBoxes.map((item) => (
                <Card key={item.id} className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white">
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-semibold text-gray-800 mb-2">{item.name}</h4>
                    <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-rose-400">{item.price}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Buns & Special Items */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Buns & Special Treats
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {menuItems.buns.map((item) => (
                <Card key={item.id} className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">{item.name}</h4>
                    <p className="text-gray-600 text-xs mb-3">{item.description}</p>
                    <span className="text-xl font-bold text-rose-400">{item.price}</span>
                    {item.minOrder && (
                      <p className="text-xs text-gray-500 mt-2 italic">{item.minOrder}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-12 bg-gradient-to-r from-rose-100 to-pink-100 p-8 rounded-2xl shadow-lg text-center">
            <p className="text-lg text-gray-700 mb-4">
              Mini cakes also available: 300gm starting from <span className="font-bold text-rose-500">₹300</span>
            </p>
            <p className="text-base text-gray-600 mb-6">Customisable flavours also available</p>
            <Button 
              size="lg" 
              className="bg-rose-400 hover:bg-rose-500 text-white px-10 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              asChild
            >
              <Link to="/contact">
                Order Now
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Reviews Teaser */}
      <section className="py-20 px-6 bg-gradient-to-b from-white to-pink-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-800 mb-4">What Our Customers Say</h2>
          <p className="text-xl text-gray-600 mb-12 font-light">Loved by cake lovers everywhere</p>
          <div className="flex justify-center items-center gap-2 mb-8">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-8 h-8 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <Button 
            size="lg" 
            variant="outline"
            className="border-2 border-rose-400 text-rose-400 hover:bg-rose-50 px-10 py-6 text-lg rounded-full shadow-lg transition-all duration-300"
            asChild
          >
            <Link to="/reviews">Read All Reviews</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;


