"use client";

import { useState } from 'react';
import { MapPin, Phone, Mail, Users, Star, Wifi, Coffee, Car, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const PropertiesPage = () => {
  const [selectedLocation, setSelectedLocation] = useState('all');

  const properties = [
    {
      id: 'delhi',
      name: 'Five Elements Hotels North Avenue',
      location: 'Delhi',
      address: '31 Bungalow Rd, Kamla Nagar, New Delhi - 110007',
      image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      images: [
        'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/1879061/pexels-photo-1879061.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
      ],
      rooms: 27,
      roomTypes: '14 Superior + 13 Deluxe',
      size: '220-240 sq ft',
      rating: 4.8,
      reviews: 245,
      phone: '+91 11 4730 0400',
      email: 'gm.delhi@fiveelementshotels.com',
      description: 'Premium hospitality in the heart of Delhi, perfect for business and leisure travelers visiting the capital city.',
      highlights: ['Near Delhi University North Campus', 'GTB Nagar Metro Station nearby', 'Business Center facilities'],
      amenities: ['Free Wi-Fi', 'Complimentary Breakfast', '24/7 Room Service', 'Business Center', 'Free Parking'],
      category: 'Business',
      priceRange: '₹3,000 - ₹5,000'
    },
    {
      id: 'goldleaf',
      name: 'Five Elements Hotels Goldleaf',
      location: 'Haldwani',
      address: 'Bareilly-Nainital Rd, Brij Vihar, Bhotia Parao, Haldwani, Uttarakhand 263139',
      image: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      images: [
        'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/1447746/pexels-photo-1447746.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
      ],
      rooms: 12,
      roomTypes: 'Air-conditioned rooms',
      size: '3-star budget property',
      rating: 4.6,
      reviews: 128,
      phone: '+91 11 4730 0400',
      email: 'reservations@fiveelementshotels.com',
      description: 'Budget-friendly comfort with easy access to Himalayan hill stations including Nainital, Ranikhet, and Mukteshwar.',
      highlights: ['7 minutes from Haldwani Railway Station', '36 minutes from Pantnagar Airport', 'Gateway to Nainital'],
      amenities: ['Free Wi-Fi', 'Complimentary Breakfast', 'Room Service', 'Rooftop Restaurant', 'Airport Shuttle'],
      category: 'Budget',
      priceRange: '₹2,000 - ₹3,500'
    },
    {
      id: 'maplewood',
      name: 'Five Elements Hotels Maplewood Premier',
      location: 'Haldwani',
      address: 'Tehri Pulia, Bareilly-Nainital Rd, Haldwani, Uttarakhand 263139',
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      images: [
        'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/1001965/pexels-photo-1001965.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
      ],
      rooms: 26,
      roomTypes: 'Boutique air-conditioned rooms',
      size: 'Boutique hotel',
      rating: 4.9,
      reviews: 187,
      phone: '+91 11 4730 0400',
      email: 'reservations@fiveelementshotels.com',
      description: 'Boutique luxury experience with premium amenities and personalized service in the foothills of the Himalayas.',
      highlights: ['42 minutes from Pantnagar Airport', 'Multi-cuisine Restaurant', 'Premium Amenities'],
      amenities: ['Free Wi-Fi', 'Multi-cuisine Restaurant', 'Premium Rooms', 'Concierge Service', 'Free Parking'],
      category: 'Boutique',
      priceRange: '₹4,000 - ₹6,500'
    },
    {
      id: 'haridwar',
      name: 'Five Elements Hotels Haridwar',
      location: 'Haridwar',
      address: 'Plot No. 121, NH-58, Near Axis Bank, Doodhadhari Chowk, Haridwar, Uttarakhand - 249410',
      image: 'https://images.pexels.com/photos/1007427/pexels-photo-1007427.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      images: [
        'https://images.pexels.com/photos/1007427/pexels-photo-1007427.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/2901215/pexels-photo-2901215.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/1078983/pexels-photo-1078983.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
      ],
      rooms: 30,
      roomTypes: 'Spiritual tourism focused',
      size: 'Sacred location',
      rating: 4.7,
      reviews: 203,
      phone: '+91 11 4730 0400',
      email: 'reservations@fiveelementshotels.com',
      description: 'Spiritual sanctuary near sacred ghats with vegetarian fine dining and easy access to temples and holy sites.',
      highlights: ['Near Har Ki Pauri', 'Bharat Mata Mandir proximity', 'Chanda Devi Temple nearby'],
      amenities: ['Vegetarian Restaurant', '24/7 Doctor on Call', 'Concierge Service', 'Temple Visit Arrangements', 'Ganga Aarti Access'],
      category: 'Spiritual',
      priceRange: '₹2,500 - ₹4,000'
    }
  ];

  const locations = [
    { value: 'all', label: 'All Locations' },
    { value: 'delhi', label: 'Delhi' },
    { value: 'haldwani', label: 'Haldwani' },
    { value: 'haridwar', label: 'Haridwar' }
  ];

  const filteredProperties = selectedLocation === 'all' 
    ? properties 
    : selectedLocation === 'haldwani'
    ? properties.filter(p => p.location === 'Haldwani')
    : properties.filter(p => p.location.toLowerCase() === selectedLocation);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-neutral-900 to-neutral-800">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="text-center text-white">
              <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">
                Our Properties
              </h1>
              <p className="text-xl text-neutral-200 max-w-3xl mx-auto">
                Discover our carefully curated collection of hotels across Delhi and Uttarakhand, 
                each offering unique experiences with consistent Five Elements standards.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Location Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {locations.map((location) => (
              <button
                key={location.value}
                onClick={() => setSelectedLocation(location.value)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  selectedLocation === location.value
                    ? 'bg-amber-600 text-white shadow-lg'
                    : 'bg-white text-neutral-700 hover:bg-amber-50 hover:text-amber-700 shadow-md'
                }`}
              >
                {location.label}
              </button>
            ))}
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProperties.map((property) => (
            <Card key={property.id} className="overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border-0">
              <div className="relative h-64">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${property.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                
                {/* Property Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-amber-600 text-white text-sm font-medium rounded-full">
                  {property.category}
                </div>

                {/* Rating Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 flex items-center space-x-2">
                  <Star className="w-4 h-4 text-amber-500 fill-current" />
                  <span className="font-semibold">{property.rating}</span>
                  <span className="text-xs text-neutral-600">({property.reviews})</span>
                </div>

                {/* Location Badge */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-amber-600" />
                      <span className="font-semibold text-neutral-900">{property.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              <CardContent className="p-8">
                <div className="space-y-6">
                  {/* Property Name & Description */}
                  <div>
                    <h3 className="font-playfair text-2xl font-bold text-neutral-900 mb-2">
                      {property.name}
                    </h3>
                    <p className="text-neutral-600 mb-4">{property.description}</p>
                    
                    {/* Price Range */}
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-amber-600">{property.priceRange}</span>
                      <span className="text-neutral-500">per night</span>
                    </div>
                  </div>

                  {/* Room Details */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-amber-50 rounded-lg">
                      <Users className="w-6 h-6 text-amber-600 mx-auto mb-1" />
                      <div className="font-semibold text-sm">{property.rooms} Rooms</div>
                      <div className="text-xs text-neutral-600">{property.roomTypes}</div>
                    </div>
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <MapPin className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                      <div className="font-semibold text-sm">Prime Location</div>
                      <div className="text-xs text-neutral-600">{property.size}</div>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <Star className="w-6 h-6 text-green-600 mx-auto mb-1" />
                      <div className="font-semibold text-sm">Rated {property.rating}</div>
                      <div className="text-xs text-neutral-600">{property.reviews} reviews</div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-2">Key Highlights</h4>
                    <div className="flex flex-wrap gap-2">
                      {property.highlights.map((highlight, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-sm"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Amenities */}
                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-2">Top Amenities</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {property.amenities.slice(0, 4).map((amenity, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-amber-600 rounded-full" />
                          <span className="text-neutral-700 text-sm">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="border-t pt-4">
                    <div className="text-sm text-neutral-600 mb-4">
                      <p className="mb-1">{property.address}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <div className="flex items-center space-x-1">
                          <Phone className="w-4 h-4" />
                          <span>{property.phone}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Mail className="w-4 h-4" />
                          <span className="truncate">{property.email}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-4">
                      <Button className="flex-1 bg-amber-600 hover:bg-amber-700">
                        Book Now
                      </Button>
                      <Button variant="outline" className="flex-1">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
            <CardContent className="p-8">
              <h3 className="font-playfair text-2xl font-bold text-neutral-900 mb-4">
                Can't Decide Which Property?
              </h3>
              <p className="text-neutral-600 mb-6">
                Our team can help you choose the perfect property based on your needs, 
                budget, and travel preferences.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-amber-600 hover:bg-amber-700">
                  Call +91 11 4730 0400
                </Button>
                <Button variant="outline">
                  WhatsApp Consultation
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PropertiesPage;