"use client";

import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      property: 'Five Elements Hotels North Avenue, Delhi',
      rating: 5,
      text: 'Exceptional service and perfect location near Delhi University. The room was spotless, staff was incredibly helpful, and the breakfast was delicious. Will definitely stay again!',
      stayType: 'Business Trip'
    },
    {
      name: 'Rajesh Kumar',
      location: 'Bangalore',
      property: 'Five Elements Hotels Maplewood Premier, Haldwani',
      rating: 5,
      text: 'Beautiful boutique property with stunning views of the Himalayas. Perfect base for our Nainital trip. The multi-cuisine restaurant exceeded our expectations.',
      stayType: 'Family Vacation'
    },
    {
      name: 'Anjali Gupta',
      location: 'Chennai',
      property: 'Five Elements Hotels Haridwar',
      rating: 5,
      text: 'Spiritual and peaceful stay near Har Ki Pauri. The vegetarian restaurant served authentic local cuisine. Staff arranged temple visits and Ganga Aarti perfectly.',
      stayType: 'Spiritual Journey'
    },
    {
      name: 'Vikram Singh',
      location: 'Delhi',
      property: 'Five Elements Hotels Goldleaf, Haldwani',
      rating: 4,
      text: 'Great value for money! Clean, comfortable rooms with excellent service. The location is perfect for exploring the hill stations. Highly recommend for budget-conscious travelers.',
      stayType: 'Weekend Getaway'
    },
    {
      name: 'Dr. Meera Patel',
      location: 'Pune',
      property: 'Five Elements Hotels North Avenue, Delhi',
      rating: 5,
      text: 'Professional environment perfect for business travelers. The business center facilities were excellent, and being close to the university area was very convenient.',
      stayType: 'Conference Attendance'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium mb-4">
            Guest Reviews
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            What Our Guests Say
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Real experiences from travelers who have discovered the Five Elements difference 
            across our properties in Delhi and Uttarakhand.
          </p>
        </div>

        {/* Testimonial Slider */}
        <div className="relative max-w-4xl mx-auto">
          <Card className="overflow-hidden shadow-xl border-0">
            <CardContent className="p-0">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`transition-opacity duration-500 ${
                    index === currentTestimonial ? 'opacity-100' : 'opacity-0 absolute inset-0'
                  }`}
                >
                  <div className="p-8 md:p-12">
                    {/* Quote Icon */}
                    <div className="text-center mb-8">
                      <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
                        <Quote className="w-8 h-8 text-amber-600" />
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex justify-center mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-6 h-6 text-amber-500 fill-current" />
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <blockquote className="text-xl md:text-2xl text-neutral-700 text-center mb-8 leading-relaxed font-light italic">
                      "{testimonial.text}"
                    </blockquote>

                    {/* Guest Info */}
                    <div className="text-center">
                      <h4 className="font-semibold text-xl text-neutral-900 mb-1">
                        {testimonial.name}
                      </h4>
                      <p className="text-neutral-600 mb-2">
                        {testimonial.location} • {testimonial.stayType}
                      </p>
                      <p className="text-sm text-amber-700 font-medium">
                        {testimonial.property}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-neutral-600 hover:text-amber-600 hover:bg-amber-50 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-neutral-600 hover:text-amber-600 hover:bg-amber-50 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Testimonial Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentTestimonial ? 'bg-amber-600' : 'bg-neutral-300'
              }`}
            />
          ))}
        </div>

        {/* Overall Rating Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-amber-600 mb-2">4.8</div>
            <div className="text-neutral-600">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-amber-600 mb-2">95%</div>
            <div className="text-neutral-600">Would Recommend</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-amber-600 mb-2">1000+</div>
            <div className="text-neutral-600">Happy Guests</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-amber-600 mb-2">4.9</div>
            <div className="text-neutral-600">Service Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;