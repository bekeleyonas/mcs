import React, { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#' },
    { name: 'Services', href: '#' },
    { name: 'Products', href: '#' },
    { name: 'Contact', href: '#' }
  ]

  return (
    <header className="fixed w-full top-0 z-50 bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-6">
        {/* Increased header height to h-24 (96px) */}
        <div className="flex items-center justify-between h-24">
          
          {/* Logo - Made even larger */}
          <div className="flex items-center">
            <img 
              src="/images/mcslogo.png"
              alt="M Computer Services"
              className="h-16 w-auto filter brightness-0 invert"  // Increased to h-16 (64px)
              onError={(e) => {
                // Fallback if logo doesn't load
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = `
                  <div class="h-14 w-14 bg-white/20 rounded-lg flex items-center justify-center text-white font-bold text-3xl">
                    M
                  </div>
                  <span class="ml-4 text-2xl font-bold text-white">M Computer Services</span>
                `;
              }}
            />
            {/* Company name - larger and always visible */}
            <div className="ml-4">
              <span className="text-2xl font-bold text-white block">M Computer Services</span>
              <span className="text-white/80 text-sm block mt-1">Professional IT Solutions</span>
            </div>
          </div>

          {/* Desktop Navigation - Adjusted for taller header */}
          <nav className="hidden lg:flex items-center space-x-12">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-white/90 hover:text-white font-medium transition-colors duration-300 text-lg hover:underline hover:underline-offset-4"
              >
                {item.name}
              </a>
            ))}
            
            {/* Get Quote Button - Larger */}
            <button className="border-2 border-white text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 text-lg shadow-lg hover:shadow-xl">
              Get Quote
            </button>
          </nav>

          {/* Mobile menu button - Only show on smaller screens */}
          <button
            className="lg:hidden text-white p-3 hover:bg-white/10 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <FaTimes className="w-8 h-8" />
            ) : (
              <FaBars className="w-8 h-8" />
            )}
          </button>
        </div>

        {/* Mobile Navigation - Full height overlay */}
        {isMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-24 bg-blue-800 z-40">
            <div className="flex flex-col p-8 space-y-6">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-white text-xl font-medium py-4 px-6 hover:bg-blue-700/50 rounded-xl transition-colors border-b border-blue-700/50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <button 
                className="mt-8 border-2 border-white text-white py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 text-xl"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Quote
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
