import React, { useState } from 'react'
import { FaServer, FaShieldAlt, FaWifi, FaCloud, FaSyncAlt, FaRocket } from 'react-icons/fa'

const FeaturesShowcase = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const features = [
    {
      icon: <FaServer className="w-10 h-10" />,
      title: "High Performance",
      description: "Business-grade computers with powerful processors for seamless multitasking."
    },
    {
      icon: <FaShieldAlt className="w-10 h-10" />,
      title: "Security First",
      description: "Built-in security features and enterprise-grade protection for your data."
    },
    {
      icon: <FaWifi className="w-10 h-10" />,
      title: "Network Ready",
      description: "Pre-configured for easy integration with your existing network infrastructure."
    },
    {
      icon: <FaCloud className="w-10 h-10" />,
      title: "Cloud Integration",
      description: "Seamless connectivity with cloud services for modern business needs."
    },
    {
      icon: <FaSyncAlt className="w-10 h-10" />,
      title: "Regular Updates",
      description: "Automatic security and software updates to keep systems current."
    },
    {
      icon: <FaRocket className="w-10 h-10" />,
      title: "Fast Deployment",
      description: "Quick setup and configuration to get your systems running immediately."
    }
  ]

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-600 text-sm font-semibold mb-4">
            Amazing Features
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            An Exhaustive List of <br />
            <span className="text-blue-600">Amazing Features</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            M Computer Services provides extraordinary IT solutions for your business. 
            Check out some of the newest technology and innovations in the industry.
          </p>
        </div>

        {/* Features grid with diagonal hover effect */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="relative bg-white rounded-xl shadow-lg overflow-hidden group transition-all duration-300 hover:shadow-xl"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Diagonal swipe overlay - starts top-left, reveals on hover */}
              <div 
                className={`
                  absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-700 
                  transform -translate-x-full -translate-y-full 
                  transition-transform duration-500 ease-out
                  ${hoveredIndex === index ? 'translate-x-0 translate-y-0' : ''}
                `}
              />
              
              {/* Card content */}
              <div className="relative p-8 z-10">
                {/* Icon - changes color on hover */}
                <div className={`
                  mb-6 transition-colors duration-300
                  ${hoveredIndex === index ? 'text-white' : 'text-blue-600'}
                `}>
                  {feature.icon}
                </div>
                
                {/* Title - changes color on hover */}
                <h3 className={`
                  text-xl font-bold mb-4 transition-colors duration-300
                  ${hoveredIndex === index ? 'text-white' : 'text-gray-900'}
                `}>
                  {feature.title}
                </h3>
                
                {/* Description - changes color on hover */}
                <p className={`
                  transition-colors duration-300
                  ${hoveredIndex === index ? 'text-white/90' : 'text-gray-600'}
                `}>
                  {feature.description}
                </p>
              </div>
              
              {/* Optional: Subtle border effect on hover */}
              <div className={`
                absolute inset-0 border-2 border-transparent rounded-xl
                transition-all duration-300
                ${hoveredIndex === index ? 'border-white/20' : ''}
              `} />
              
              {/* Diagonal corner accent */}
              <div className={`
                absolute top-0 right-0 w-0 h-0 
                border-t-[40px] border-r-[40px] border-t-blue-600 border-r-transparent
                transition-opacity duration-300
                ${hoveredIndex === index ? 'opacity-0' : 'opacity-100'}
              `} />
            </div>
          ))}
        </div>

        {/* CTA button */}
        <div className="text-center mt-12">
          <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300">
            More Features
          </button>
        </div>
      </div>
    </section>
  )
}

export default FeaturesShowcase
