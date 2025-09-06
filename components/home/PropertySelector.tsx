"use client";

import { useState } from 'react';
import { MapPin, Wifi, Coffee, Car, Star, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const PropertySelector = () => {
  const [selectedProperty, setSelectedProperty] = useState(0);

  const properties = [
    {
      id: 'delhi',
      name: 'Five Elements Hotels North Avenue',
      location: 'Delhi',
      address: '31, Bungalow Rd, Kamla Nagar, New Delhi, Delhi - 110007',
      image: './images/room1.jpg',
      rooms: '27 Rooms',
      roomTypes: '14 Superior + 13 Deluxe',
      size: '220-240 sq ft',
      highlights: ['Near Delhi University', 'GTB Nagar Metro', 'Business Center'],
      phone: '+91 11 4730 0400',
      email: 'gm.delhi@fiveelementshotels.com',
      description: 'Experience the ultimate convenience and comfort at Five Elements Hotels ',
      amenities: ['Free Wi-Fi', 'Buffet Breakfast', '24/7 Room Service', 'Business Center', 'Free Parking'],
      rating: 4.8
    },
    {
      id: 'goldleaf',
      name: 'Five Elements Hotels Goldleaf',
      location: 'Haldwani',
      address: 'Bareilly - Nainital Rd, Brij Vihar, Bhotia Parao, Haldwani, Uttarakhand 263139',
      image: './images/room2.jpg',
      rooms: '12 Rooms',
      roomTypes: 'Air-conditioned rooms',
      size: '3-star budget property',
      highlights: ['7 min from Railway Station', '36 min from Airport', 'Gateway to Nainital'],
      phone: '+91 70 1714 2135',
      email: 'book.haldwani2@fiveelementshotels.com',
      description: 'Nestled in the heart of Haldwani, the bustling financial capital of Uttarakhand',
      amenities: ['Free Wi-Fi', 'Buffet Breakfast', 'Room Service', 'Rooftop Restaurant', 'Airport Shuttle'],
      rating: 4.6
    },
    {
      id: 'maplewood',
      name: 'Five Elements Hotels Maplewood Premier',
      location: 'Haldwani',
      address: 'Tehri Pulia, Bareilly - Nainital Rd, Haldwani, Uttarakhand 263139',
      image: './images/room3.jpg',
      rooms: '26 Rooms',
      roomTypes: 'Air-conditioned boutique rooms',
      size: 'Boutique hotel',
      highlights: ['42 min from Airport', 'Multi-cuisine Restaurant', 'Premium Amenities'],
      phone: '+91 59 4629 2341',
      email: 'book.haldwani1@fiveelementshotels.com',
      description: 'At Five Elements Hotels Maplewood Premier in Haldwani, corporate travellers find a unique blend of comfort and convenience.',
      amenities: ['Free Wi-Fi', 'Multi-cuisine Restaurant', 'Premium Rooms', 'Concierge', 'Free Parking'],
      rating: 4.9
    },
    {
      id: 'haridwar',
      name: 'Five Elements Hotels Haridwar',
      location: 'Haridwar',
      address: 'Plot No. 121, NH-58, Near Axis Bank, Doodhadhari Chowk, Karnaprayag - Haridwar Road, Haridwar, Uttarakhand - 249410',
      image: './images/room4.jpg',
      rooms: 'Multiple Rooms',
      roomTypes: 'Spiritual tourism focused',
      size: 'Sacred location',
      highlights: ['Near Har Ki Pauri', 'Bharat Mata Mandir', 'Chanda Devi Temple'],
      phone: '+91 84 4859 4757',
      email: 'book.haridwar@fiveelementshotels.com',
      description: 'Experience the spiritual heart of India at Five Elements Hotels, Haridwar. ',
      amenities: ['Vegetarian Restaurant', '24/7 Doctor', 'Concierge', 'Temple Visits', 'Ganga Aarti Access'],
      rating: 4.7
    }
  ];

  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Our Properties
          </h2>
          <p className="text-xl text-neutral-600 max-w-4xl mx-auto">
            Discover our carefully curated collection of hotels across Delhi and Uttarakhand, 
            each offering unique experiences while maintaining our signature standards of conscious hospitality.
          </p>
        </div>

        {/* Property Tabs */}
        <div className="flex flex-wrap justify-center mb-12 gap-4">
          {properties.map((property, index) => (
            <button
              key={property.id}
              onClick={() => setSelectedProperty(index)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedProperty === index
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-white text-neutral-700 hover:bg-amber-50 hover:text-amber-700'
              }`}
            >
              {property.location}
            </button>
          ))}
        </div>

        {/* Selected Property Details */}
        <Card className="overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Property Image */}
            <div className="relative h-96 lg:h-full">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${properties[selectedProperty].image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              
              {/* Rating Badge */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 flex items-center space-x-2">
                <Star className="w-4 h-4 text-amber-500 fill-current" />
                <span className="font-semibold">{properties[selectedProperty].rating}</span>
              </div>

              {/* Property Badge */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="w-4 h-4 text-amber-600" />
                    <span className="font-semibold text-neutral-900">
                      {properties[selectedProperty].location}
                    </span>
                  </div>
                  <h3 className="font-playfair text-lg font-bold text-neutral-900">
                    {properties[selectedProperty].name}
                  </h3>
                </div>
              </div>
            </div>

            {/* Property Information */}
            <CardContent className="p-8">
              <div className="space-y-6">
                {/* Description */}
                <p className="text-lg text-neutral-700 leading-relaxed">
                  {properties[selectedProperty].description}
                </p>

                {/* Room Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-amber-50 rounded-lg">
                    <Users className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                    <div className="font-semibold text-neutral-900">
                      {properties[selectedProperty].rooms}
                    </div>
                    <div className="text-sm text-neutral-600">
                      {properties[selectedProperty].roomTypes}
                    </div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <div className="font-semibold text-neutral-900">Prime Location</div>
                    <div className="text-sm text-neutral-600">
                      {properties[selectedProperty].size}
                    </div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <Star className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <div className="font-semibold text-neutral-900">Premium Service</div>
                    <div className="text-sm text-neutral-600">Zero-defect standards</div>
                  </div>
                </div>

                {/* Highlights */}
                <div>
                  <h4 className="font-semibold text-neutral-900 mb-3">Key Highlights</h4>
                  <div className="flex flex-wrap gap-2">
                    {properties[selectedProperty].highlights.map((highlight, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <h4 className="font-semibold text-neutral-900 mb-3">Amenities</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {properties[selectedProperty].amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-amber-600 rounded-full" />
                        <span className="text-neutral-700 text-sm">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact */}
                <div className="border-t pt-6">
                  <div className="text-sm text-neutral-600 mb-4">
                    <p className="mb-1">Address: {properties[selectedProperty].address}</p>
                    <p>Phone: {properties[selectedProperty].phone}</p>
                    <p>Email: {properties[selectedProperty].email}</p>
                  </div>
                  <div className="flex space-x-4">
                    <Button className="flex-1 bg-amber-600 hover:bg-amber-700">Book Now </Button>
                    <Button variant="outline" className="flex-1">View Details </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default PropertySelector;