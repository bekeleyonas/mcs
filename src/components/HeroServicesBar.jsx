import React from 'react'
import { FaTruck, FaUndo, FaHeadset } from 'react-icons/fa'

const HeroServicesBar = () => {
  const services = [
    {
      icon: <FaTruck className="w-5 h-5" />,
      title: "Free Delivery",
      description: "Fast delivery in Addis Ababa"
    },
    {
      icon: <FaUndo className="w-5 h-5" />,
      title: "30-Day Warranty",
      description: "Money Back Guarantee"
    },
    {
      icon: <FaHeadset className="w-5 h-5" />,
      title: "24/7 Support",
      description: "Available to all customers"
    }
  ]

  return (
    <div className="bg-blue-50 border-y border-gray-200 py-4">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {services.map((service, index) => (
            <div 
              key={index}
              className="flex items-center mb-3 md:mb-0 md:w-1/3"
            >
              <div className="text-blue-600 mr-3">
                {service.icon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm">
                  {service.title}
                </h3>
                <p className="text-xs text-gray-600">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HeroServicesBar
