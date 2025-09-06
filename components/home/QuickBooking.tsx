"use client";

import { useState } from 'react';
import { Calendar, Users, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const QuickBooking = () => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [property, setProperty] = useState('');

  const properties = [
    { value: 'delhi', label: 'North Avenue, Delhi' },
    { value: 'goldleaf', label: 'Goldleaf, Haldwani' },
    { value: 'maplewood', label: 'Maplewood Premier, Haldwani' },
    { value: 'haridwar', label: 'Haridwar' },
  ];

  return (
    <div className="relative -mt-20 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="bg-white shadow-2xl border-0">
          <CardContent className="p-6 lg:p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">Find Your Perfect Stay</h2>
              <p className="text-neutral-600">Check availability across all our properties</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Property Selection */}
              <div className="lg:col-span-1">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Property
                </label>
                <select
                  value={property}
                  onChange={(e) => setProperty(e.target.value)}
                  className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="">All Properties</option>
                  {properties.map((prop) => (
                    <option key={prop.value} value={prop.value}>{prop.label}</option>
                  ))}
                </select>
              </div>

              {/* Check-in */}
              <div className="lg:col-span-1">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Check-in
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              {/* Check-out */}
              <div className="lg:col-span-1">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Check-out
                </label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  min={checkIn || new Date().toISOString().split('T')[0]}
                />
              </div>

              {/* Guests */}
              <div className="lg:col-span-1">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  <Users className="w-4 h-4 inline mr-1" />
                  Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5+">5+ Guests</option>
                </select>
              </div>

              {/* Search Button */}
              <div className="lg:col-span-1">
                <label className="block text-sm font-medium text-transparent mb-2">Search</label>
                <Button className="w-full h-12 bg-amber-600 hover:bg-amber-700 text-white font-semibold">
                  Check Availability
                </Button>
              </div>
            </div>

            {/* Special Offers Banner */}
            <div className="mt-6 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-200">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-semibold text-neutral-900">Special Offers Available</h3>
                  <p className="text-sm text-neutral-600">Early Bird: 20% off • Instant Saving: 15% off rooms + 10% F&B</p>
                </div>
                <Button variant="outline" size="sm" className="mt-2 md:mt-0 border-amber-600 text-amber-700 hover:bg-amber-50">
                  View All Offers
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default QuickBooking;