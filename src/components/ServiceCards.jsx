import React from 'react'
import { FaTruck, FaUndo, FaHeadphones } from 'react-icons/fa'

const ServiceCards = () => {
  const services = [
    {
      icon: <FaTruck className="w-12 h-12" />,
      title: "Fast Delivery",
      description: "Easy and fast delivery in Addis Ababa. Check out our delivery options."
    },
    {
      icon: <FaUndo className="w-12 h-12" />,
      title: "30-Day Warranty",
      description: "Free support with our 30 Day Money Back Guarantee."
    },
    {
      icon: <FaHeadphones className="w-12 h-12" />,
      title: "24/7 Support",
      description: "Fast and thorough support, available to all customers 24/7."
    }
  ]

  return (
    <section className="py-12 bg-white">
      <div className="container-site">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="text-center p-8 rounded-xl border border-gray-200 hover:border-primary transition-colors duration-300"
            >
              <div className="text-primary mb-6 flex justify-center">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServiceCards
