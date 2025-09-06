"use client";

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: './images/IMG_9511.jpeg',
      location: 'Delhi',
      title: 'Five Elements Hotels North Avenue',
      subtitle: 'Premium hospitality in the heart of Delhi',
      description: '27 elegantly designed rooms near Delhi University with world-class amenities and conscious hospitality.',
    },
    {
      image: './images/IMG-20230917-WA0040.jpg',
      location: 'Haldwani',
      title: 'Gateway to the Himalayas',
      subtitle: 'Two exceptional properties in Uttarakhand',
      description: 'Experience luxury at Goldleaf and Maplewood Premier, your perfect base for exploring Nainital and beyond.',
    },
    {
      image: './images/20_a40f1dcb.jpeg',
      location: 'Haridwar',
      title: 'Spiritual Sanctuary',
      subtitle: 'Immerse in sacred experiences',
      description: 'Stay near Har Ki Pauri and sacred temples while enjoying modern comfort and vegetarian fine dining.',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
          
          {/* Content */}
          <div className="relative h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                {/* Location Badge */}
                <div className="flex items-center space-x-2 mb-4">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span className="text-amber-400 font-medium text-sm uppercase tracking-wide">
                    {slide.location}
                  </span>
                </div>

                {/* Main Title */}
                <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
                  {slide.title}
                </h1>

                {/* Subtitle */}
                <h2 className="text-xl md:text-2xl text-amber-100 mb-6 font-light">
                  {slide.subtitle}
                </h2>

                {/* Description */}
                <p className="text-lg text-gray-200 mb-8 leading-relaxed max-w-2xl">
                  {slide.description}
                </p>

                {/* Rating */}
                {/* <div className="flex items-center space-x-2 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                  ))}
                  <span className="text-white ml-2">4.8/5 Guest Rating</span>
                </div> */}

                {/* CTAs */}
                {/* <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                  <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 text-lg">
                    Book Your Stay
                  </Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-neutral-900 px-8 py-3 text-lg">
                    Explore Properties
                  </Button>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/80 hover:text-white transition-colors p-2 rounded-full bg-black/20 hover:bg-black/30"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/80 hover:text-white transition-colors p-2 rounded-full bg-black/20 hover:bg-black/30"
      >
        <ChevronRight className="w-8 h-8" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? 'bg-amber-500' : 'bg-white/40'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 text-white/60 text-sm">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/40 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;