"use client";

import { Leaf, Heart, Award, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const BrandStory = () => {
  const values = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: 'Environmental Consciousness',
      description: 'Committed to sustainable practices and eco-friendly operations across all our properties.',
      color: 'text-green-600 bg-green-50'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Social Responsibility',
      description: 'Supporting local communities and creating positive social impact through responsible hospitality.',
      color: 'text-red-600 bg-red-50'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Zero-Defect Service',
      description: 'Professional management ensuring consistent quality and exceptional guest experiences.',
      color: 'text-amber-600 bg-amber-50'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Expansion Vision',
      description: 'Growing from 4 properties to 100+ hotels by 2030 while maintaining our core values.',
      color: 'text-blue-600 bg-blue-50'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium mb-4">
            Our Story
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            India's Premier Conscious <br />Hospitality Brand
          </h2>
          <p className="text-xl text-neutral-600 max-w-5xl mx-auto leading-relaxed">
            Founded on the principles of conscious hospitality, Five Elements Hotels represents 
            a new era of premium accommodation that balances luxury with environmental and social responsibility. 
            Headquartered in Gurugram, Haryana, we're redefining the mid-market hospitality experience across India.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="mb-20">
          <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
            <CardContent className="p-8 md:p-12 text-center">
              <h3 className="font-playfair text-3xl font-bold text-neutral-900 mb-4">
                Our Mission
              </h3>
              <p className="text-lg text-neutral-700 max-w-3xl mx-auto leading-relaxed">
                To create India's premier chain of socially and environmentally conscious hotels, 
                delivering zero-defect service through professional management while maintaining 
                owner-driven independent property charm and competitive mid-market positioning.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {values.map((value, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${value.color}`}>
                  {value.icon}
                </div>
                <h3 className="font-semibold text-xl text-neutral-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Statistics */}
        <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 rounded-2xl p-12 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-amber-400 mb-2">4</div>
              <div className="text-neutral-300">Current Properties</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-amber-400 mb-2">100+</div>
              <div className="text-neutral-300">Target by 2030</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-amber-400 mb-2">65+</div>
              <div className="text-neutral-300">Total Rooms</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-amber-400 mb-2">4.7</div>
              <div className="text-neutral-300">Average Rating</div>
            </div>
          </div>
        </div>

        {/* Leadership */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="font-playfair text-3xl font-bold text-neutral-900 mb-4">
              Leadership Excellence
            </h3>
            <p className="text-lg text-neutral-600">
              Led by industry veterans with proven track records in hospitality management
            </p>
          </div>

          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-amber-600 to-amber-800 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-3xl">RC</span>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <h4 className="font-semibold text-2xl text-neutral-900 mb-2">
                    Rakesh Chaturvedi
                  </h4>
                  <p className="text-amber-700 font-medium mb-4">Chief Operating Officer</p>
                  <p className="text-neutral-600 leading-relaxed">
                    Bringing extensive experience from Clarks Inn Hotels and Spree Hotels, 
                    Rakesh leads our operational excellence and expansion strategy, ensuring 
                    consistent service standards across all properties while maintaining 
                    our commitment to conscious hospitality.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;