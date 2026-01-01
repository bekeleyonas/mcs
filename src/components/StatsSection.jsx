import React from 'react'
import { FaSmile, FaShoppingCart, FaStore } from 'react-icons/fa'
import { FaComputer } from 'react-icons/fa6'

const StatsSection = () => {
  const stats = [
    {
      icon: <FaSmile className="w-8 h-8" />,
      value: "100%",
      label: "Client Satisfaction",
      change: "+",
      description: "Happy customers across Ethiopia"
    },
    {
      icon: <FaComputer className="w-8 h-8" />,
      value: "500+",
      label: "Systems Deployed",
      change: "+",
      description: "Computers and networks installed"
    },
    {
      icon: <FaShoppingCart className="w-8 h-8" />,
      value: "2000+",
      label: "Product Sales",
      change: "+",
      description: "Hardware and software sold"
    },
    {
      icon: <FaStore className="w-8 h-8" />,
      value: "3",
      label: "Service Locations",
      change: "+",
      description: "Across major cities"
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Reach & Impact
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Serving businesses across Ethiopia with reliable IT solutions and support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center p-8 rounded-xl border border-gray-200 hover:border-primary transition-colors duration-300"
            >
              <div className="text-primary mb-4 flex justify-center">
                {stat.icon}
              </div>
              
              <div className="flex items-center justify-center mb-2">
                <span className="text-4xl font-bold text-gray-900">
                  {stat.value}
                </span>
                <span className="text-secondary ml-2 text-xl font-semibold">
                  {stat.change}
                </span>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {stat.label}
              </h3>
              
              <p className="text-gray-600">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-gray-50 rounded-2xl">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Find M Computer Services
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our service partners bring unique skills and knowledge to customers across Ethiopia.
            </p>
            <button className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Find a Service Center
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StatsSection
