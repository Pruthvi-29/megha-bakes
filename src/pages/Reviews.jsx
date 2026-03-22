import React from 'react';
import { Star, Quote } from 'lucide-react';
import { reviews } from '../data/mockData';
import { Card, CardContent } from '../components/ui/card';

const Reviews = () => {
  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, idx) => (
      <Star 
        key={idx} 
        className={`w-5 h-5 ${idx < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-rose-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">Customer Reviews</h1>
          <p className="text-xl text-gray-600 font-light mb-8">See what our happy customers have to say</p>
          
          <div className="flex justify-center items-center gap-2 mb-4">
            {renderStars(5)}
          </div>
          <p className="text-lg text-gray-700">
            <span className="text-3xl font-bold text-rose-500">5.0</span> out of 5 based on {reviews.length} reviews
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <Card key={review.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white hover:-translate-y-2">
              <CardContent className="p-8">
                <div className="mb-4">
                  <Quote className="w-10 h-10 text-rose-200" />
                </div>
                
                <div className="flex gap-1 mb-4">
                  {renderStars(review.rating)}
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{review.review}"
                </p>

                <div className="pt-4 border-t border-gray-100">
                  <p className="font-semibold text-gray-800 text-lg">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.date}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add Review CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-rose-100 to-pink-100 p-12 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Have you tried our cakes?</h2>
          <p className="text-lg text-gray-600 mb-6">We'd love to hear your feedback!</p>
          <p className="text-gray-700">
            Share your experience on our social media or send us a message.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Reviews;


