import React, { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Simple navigation items - no dropdowns
  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Products', href: '#products' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Main header container with smooth edges */}
      <div className="container-site">
        <div className="flex items-center justify-between h-20 px-0">
          
          {/* Logo on left */}
          <div className="flex items-center space-x-4">
              <img 
                src="/images/mcslogo.png"
                alt="M Computer Services"
                className="w-20 h-20 object-contain"
              />
            <div>
              <h1 className="text-2xl font-bold text-navy">M Computer Solutions</h1>
              <p className="text-sm text-gray-500 hidden md:block">Professional IT Solutions</p>
            </div>
          </div>

          {/* Desktop Navigation - Simple links on right */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-navy font-medium transition-colors relative group"
              >
                {item.name}
                {/* Underline effect on hover */}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
            
            {/* Simple call to action button */}
            <button className="bg-todas-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-todas-primary-dark transition-colors shadow-md">
              Get Quote
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-gray-700 p-2 hover:text-navy transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <FaTimes className="w-6 h-6" />
            ) : (
              <FaBars className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 py-6 animate-slideDown">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-navy font-medium py-3 px-4 hover:bg-gray-50 rounded-lg transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <button 
                className="mt-4 bg-todas-primary text-white py-4 rounded-lg font-semibold hover:bg-todas-primary-dark transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Request Quote
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
