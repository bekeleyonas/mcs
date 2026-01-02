import React, { useState } from 'react'
import { FaChevronDown, FaPhone, FaBars, FaTimes } from 'react-icons/fa'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)

  const menuItems = [
    {
      name: 'Products',
      dropdown: [
        { name: 'Business Computers', href: '#computers' },
        { name: 'Laptops', href: '#laptops' },
        { name: 'Servers', href: '#servers' },
        { name: 'Printers & Scanners', href: '#printers' },
        { name: 'Networking Equipment', href: '#networking' }
      ]
    },
    {
      name: 'Services',
      dropdown: [
        { name: 'Computer Sales', href: '#computer-sales' },
        { name: 'CCTV Installation', href: '#cctv' },
        { name: 'Network Setup', href: '#networking' },
        { name: 'Data Center Solutions', href: '#datacenter' },
        { name: 'IT Maintenance', href: '#maintenance' },
        { name: '24/7 Support', href: '#support' }
      ]
    },
    {
      name: 'Solutions',
      dropdown: [
        { name: 'For Small Business', href: '#small-business' },
        { name: 'For Enterprises', href: '#enterprise' },
        { name: 'For Government', href: '#government' },
        { name: 'For Education', href: '#education' },
        { name: 'Custom Solutions', href: '#custom' }
      ]
    },
    {
      name: 'Company',
      href: '#company'
    },
    {
      name: 'Contact',
      href: '#contact'
    }
  ]

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-100">
      <div className="container-site">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-navy to-deepblue rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-2xl">M</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-navy">M Computer Services</h1>
              <p className="text-sm text-gray-500 hidden md:block">Professional IT Solutions</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item, index) => (
              <div 
                key={index}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-gray-700 hover:text-navy font-medium transition-colors py-2"
                  >
                    {item.name}
                  </a>
                ) : (
                  <button
                    className="flex items-center space-x-1 text-gray-700 hover:text-navy font-medium transition-colors py-2"
                  >
                    <span>{item.name}</span>
                    <FaChevronDown className="w-3 h-3 mt-1" />
                  </button>
                )}

                {/* Dropdown Menu */}
                {item.dropdown && activeDropdown === index && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-200 py-3 z-50 animate-fadeIn">
                    {item.dropdown.map((subItem, subIndex) => (
                      <a
                        key={subIndex}
                        href={subItem.href}
                        className="block px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-navy transition-colors"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {subItem.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Contact Button */}
            <div className="flex items-center space-x-6">
              <a 
                href="tel:+251911234567" 
                className="flex items-center space-x-3 text-gray-700 hover:text-navy"
              >
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                  <FaPhone className="w-4 h-4" />
                </div>
                <div className="hidden xl:block">
                  <div className="text-sm text-gray-500">Call us</div>
                  <div className="font-semibold">+251 911 234 567</div>
                </div>
              </a>
              <button className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-800 transition-colors shadow-lg">
                Get Quote
              </button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-700 p-2"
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
          <div className="lg:hidden border-t border-gray-100 py-6 animate-slideDown">
            <div className="space-y-4">
              {menuItems.map((item, index) => (
                <div key={index} className="border-b border-gray-100 pb-4 last:border-0">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="block text-gray-700 hover:text-navy font-medium py-3"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  ) : (
                    <div>
                      <div className="text-gray-700 font-medium py-3">
                        {item.name}
                      </div>
                      <div className="pl-4 space-y-2">
                        {item.dropdown?.map((subItem, subIndex) => (
                          <a
                            key={subIndex}
                            href={subItem.href}
                            className="block text-gray-600 hover:text-navy py-2"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            • {subItem.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Mobile Contact */}
              <div className="pt-4 border-t border-gray-200">
                <a 
                  href="tel:+251911234567" 
                  className="flex items-center space-x-4 text-gray-700 py-4"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    <FaPhone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">24/7 Support</div>
                    <div className="font-semibold text-lg">+251 911 234 567</div>
                  </div>
                </a>
                <button 
                  className="w-full bg-accent text-white py-4 rounded-lg font-semibold hover:bg-red-800 transition-colors mt-4"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Request Free Consultation
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
