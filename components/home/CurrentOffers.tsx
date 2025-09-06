"use client";

import { Calendar, Percent, Gift, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const CurrentOffers = () => {
  const offers = [
    {
      id: 'early-bird',
      icon: <Clock className="w-8 h-8" />,
      title: 'Early Bird Offer',
      discount: '20% OFF',
      description: 'Book 15+ days in advance and save big on your stay',
      terms: 'Valid for bookings 15 days in advance',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      id: 'instant-saving',
      icon: <Percent className="w-8 h-8" />,
      title: 'Instant Saving Deal',
      discount: '15% OFF Rooms + 10% OFF F&B',
      description: 'Immediate savings on accommodation and dining',
      terms: 'Limited time offer on all properties',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      id: 'monsoon',
      icon: <Calendar className="w-8 h-8" />,
      title: 'Monsoon Special',
      discount: 'Seasonal Packages',
      description: 'Experience the magic of monsoons with special rates',
      terms: 'Valid during monsoon season',
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50',
      textColor: 'text-indigo-600'
    },
    {
      id: 'elements-offer',
      icon: <Gift className="w-8 h-8" />,
      title: 'Special Elements Offer',
      discount: 'Exclusive Benefits',
      description: 'Room upgrades, complimentary Wi-Fi, and meal inclusions',
      terms: 'Subject to availability',
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-neutral-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium mb-4">
            Limited Time Offers
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            Exclusive Deals & Packages
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Take advantage of our current promotional offers and experience premium hospitality 
            at exceptional value across all Five Elements properties.
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {offers.map((offer) => (
            <Card key={offer.id} className="group hover:shadow-xl transition-all duration-300 border-0 overflow-hidden">
              <CardContent className="p-0">
                {/* Offer Header */}
                <div className={`bg-gradient-to-r ${offer.color} p-6 text-white relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 ${offer.bgColor} rounded-full flex items-center justify-center`}>
                        <span className={offer.textColor}>
                          {offer.icon}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">{offer.discount}</div>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{offer.title}</h3>
                    <p className="text-white/90">{offer.description}</p>
                  </div>
                </div>

                {/* Offer Details */}
                <div className="p-6">
                  <div className="mb-4">
                    <p className="text-sm text-neutral-600 mb-4">
                      <strong>Terms:</strong> {offer.terms}
                    </p>
                    
                    {/* Benefits List */}
                    <div className="space-y-2 mb-6">
                      <h4 className="font-semibold text-neutral-900">Included Benefits:</h4>
                      <ul className="space-y-1 text-sm text-neutral-600">
                        <li className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div>
                          <span>Valid across all properties</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div>
                          <span>Complimentary Wi-Fi included</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div>
                          <span>Free buffet breakfast</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div>
                          <span>Flexible booking options</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <Button className="w-full bg-neutral-900 hover:bg-neutral-800 text-white group-hover:bg-amber-600 group-hover:hover:bg-amber-700 transition-colors">
                    Book This Offer
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Special Packages Section */}
        <div className="bg-gradient-to-r from-amber-900 to-orange-900 rounded-2xl p-8 md:p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="font-playfair text-3xl font-bold mb-4">Bharat Dekho Package</h3>
            <p className="text-lg text-amber-100">
              Explore India with our specially curated domestic tourism packages
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold mb-2">Cultural Tours</h4>
              <p className="text-amber-100 text-sm">Discover India's rich heritage and spiritual traditions</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold mb-2">Flexible Stays</h4>
              <p className="text-amber-100 text-sm">Customizable itineraries across multiple properties</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Percent className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold mb-2">Special Rates</h4>
              <p className="text-amber-100 text-sm">Exclusive pricing for domestic travelers</p>
            </div>
          </div>

          <div className="text-center mt-8">
            <Button className="bg-white text-amber-900 hover:bg-amber-50 px-8 py-3">
              Explore Bharat Dekho Packages
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CurrentOffers;