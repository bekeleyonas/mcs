import React from 'react'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main footer content - 4 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          
          {/* Column 1: Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <img 
                src="/images/mcslogo.png"
                alt="M Computer Services"
                className="h-10 w-auto filter brightness-0 invert mr-3"
              />
              <h3 className="text-xl font-bold">M Computer Services</h3>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Professional IT solutions provider in Ethiopia. We offer computer sales, 
              networking, CCTV installation, maintenance, and consultancy services.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaInstagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-b border-gray-800 pb-2">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Services</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Products</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-b border-gray-800 pb-2">Our Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Computer Sales</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">CCTV Installation</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Computer Networking</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Computer Maintenance</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">IT Consultancy</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-b border-gray-800 pb-2">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <FaPhone className="w-5 h-5 text-gray-400 mt-1 mr-3" />
                <div>
                  <div className="font-medium">Phone</div>
                  <div className="text-gray-400">+251 911 234 567</div>
                  <div className="text-gray-500 text-sm">24/7 Support Available</div>
                </div>
              </div>
              <div className="flex items-start">
                <FaEnvelope className="w-5 h-5 text-gray-400 mt-1 mr-3" />
                <div>
                  <div className="font-medium">Email</div>
                  <div className="text-gray-400">info@mcomputerservices.et</div>
                  <div className="text-gray-400">sales@mcomputerservices.et</div>
                </div>
              </div>
              <div className="flex items-start">
                <FaMapMarkerAlt className="w-5 h-5 text-gray-400 mt-1 mr-3" />
                <div>
                  <div className="font-medium">Location</div>
                  <div className="text-gray-400">Addis Ababa, Ethiopia</div>
                  <div className="text-gray-500 text-sm">Free delivery within city</div>
                </div>
              </div>
              <div className="flex items-start">
                <FaClock className="w-5 h-5 text-gray-400 mt-1 mr-3" />
                <div>
                  <div className="font-medium">Business Hours</div>
                  <div className="text-gray-400">Mon-Fri: 8:30 AM - 6:30 PM</div>
                  <div className="text-gray-400">Sat: 9:00 AM - 4:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="mb-10 p-6 bg-gray-800 rounded-xl">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0 md:mr-6">
              <h4 className="text-lg font-semibold mb-2">Stay Updated</h4>
              <p className="text-gray-400 text-sm">Subscribe to our newsletter for IT tips and offers.</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input 
                type="email" 
                placeholder="Your email address"
                className="px-4 py-3 rounded-l-lg bg-gray-700 text-white flex-grow md:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-r-lg font-semibold transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-500 text-sm">
                © {currentYear} M Computer Services. All rights reserved.
              </p>
              <p className="text-gray-600 text-xs mt-1">
                VAT Registration: ET123456789 | Business License: 987654321
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
              <span className="text-gray-600">•</span>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
              <span className="text-gray-600">•</span>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a>
              <span className="text-gray-600">•</span>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
