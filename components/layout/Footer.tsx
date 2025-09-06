"use client";

import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  const properties = [
    {
      name: 'North Avenue, Delhi',
      address: '31 Bungalow Rd, Kamla Nagar, New Delhi - 110007',
      phone: '+91 11 4730 0400',
      email: 'gm.delhi@fiveelementshotels.com'
    },
    {
      name: 'Goldleaf, Haldwani',
      address: 'Bareilly-Nainital Rd, Brij Vihar, Bhotia Parao, Haldwani - 263139',
      phone: '+91 11 4730 0400',
      email: 'reservations@fiveelementshotels.com'
    },
    {
      name: 'Maplewood Premier, Haldwani',
      address: 'Tehri Pulia, Bareilly-Nainital Rd, Haldwani - 263139',
      phone: '+91 11 4730 0400',
      email: 'reservations@fiveelementshotels.com'
    },
    {
      name: 'Haridwar',
      address: 'Plot No. 121, NH-58, Near Axis Bank, Doodhadhari Chowk, Haridwar - 249410',
      phone: '+91 11 4730 0400',
      email: 'reservations@fiveelementshotels.com'
    }
  ];

  return (
    <footer className="bg-neutral-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <img src="./images/logo2.png" className='w-40' alt="Five Elements Hotels" />
              {/* <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">5E</span>
              </div>
              <div>
                <h3 className="font-playfair text-xl font-bold">Five Elements Hotels</h3>
                <p className="text-sm text-neutral-400">Conscious Hospitality</p>
              </div> */}
            </div>
            <p className="text-neutral-300 mb-6 leading-relaxed">India's premier chain of socially and environmentally conscious hotels, 
              delivering zero-defect service with professional management standards. </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-neutral-400 hover:text-amber-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-neutral-400 hover:text-amber-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-neutral-400 hover:text-amber-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-neutral-400 hover:text-amber-500 transition-colors">
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-neutral-300 hover:text-amber-500 transition-colors">Home</Link></li>
              <li><Link href="/properties" className="text-neutral-300 hover:text-amber-500 transition-colors">Properties</Link></li>
              <li><Link href="/rooms-rates" className="text-neutral-300 hover:text-amber-500 transition-colors">Rooms & Rates</Link></li>
              <li><Link href="/dining" className="text-neutral-300 hover:text-amber-500 transition-colors">Dining</Link></li>
              <li><Link href="/offers" className="text-neutral-300 hover:text-amber-500 transition-colors">Current Offers</Link></li>
              <li><Link href="/corporate" className="text-neutral-300 hover:text-amber-500 transition-colors">Corporate Services</Link></li>
              <li><Link href="/about" className="text-neutral-300 hover:text-amber-500 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-neutral-300 hover:text-amber-500 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              <li><span className="text-neutral-300">Room Service 24/7</span></li>
              <li><span className="text-neutral-300">Complimentary Wi-Fi</span></li>
              <li><span className="text-neutral-300">Free Buffet Breakfast</span></li>
              <li><span className="text-neutral-300">Airport Shuttle</span></li>
              <li><span className="text-neutral-300">Multi-cuisine Restaurant</span></li>
              <li><span className="text-neutral-300">Business Center</span></li>
              <li><span className="text-neutral-300">Laundry Service</span></li>
              <li><span className="text-neutral-300">Corporate Bookings</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-neutral-300 text-sm">Plot No 17/1, Mehrauli-Gurgaon Rd, Block C, Old DLF Colony, Sector 14, Gurugram, Haryana 122001 </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-amber-500" />
                <span className="text-neutral-300">+91 11 4730 0400 </span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-amber-500" />
                <span className="text-neutral-300">gm.corp@fiveelementshotels.com </span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-neutral-800 rounded-lg">
              <h5 className="font-medium mb-2">WhatsApp Bookings</h5>
              <p className="text-sm text-neutral-300">Quick reservations and support</p>
              <Link 
                href="https://wa.me/911147300400" 
                className="inline-block mt-2 text-green-400 hover:text-green-300 transition-colors"
              >
                Start Chat →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-neutral-400 text-sm">
              © 2025 Five Elements Hotels. All rights reserved. Powered by <a href="http://www.internetmoguls.com/" title="Internet Moguls" target="_blank">Internet Moguls </a>              
            </div>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-neutral-400 hover:text-amber-500 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-neutral-400 hover:text-amber-500 transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/sitemap" className="text-neutral-400 hover:text-amber-500 transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;