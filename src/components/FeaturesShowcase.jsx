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
    <section className="py-16 bg-gray-50">
      <div className="container-site">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Amazing Features
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            M Computer Services provides extraordinary IT solutions for your business. 
            Check out some of the newest technology and innovations in the industry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="relative bg-white rounded-xl shadow-lg overflow-hidden group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Diagonal swipe overlay - hidden by default */}
              <div 
                className={`
                  absolute inset-0 bg-gradient-to-br from-primary to-secondary 
                  transform -translate-x-full -translate-y-full 
                  transition-transform duration-500 ease-out
                  ${hoveredIndex === index ? 'translate-x-0 translate-y-0' : ''}
                `}
              />
              
              {/* Content container */}
              <div className="relative p-8 z-10">
                {/* Icon - changes color on hover */}
                <div className={`
                  mb-6 transition-colors duration-300
                  ${hoveredIndex === index ? 'text-white' : 'text-primary'}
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
              
              {/* Optional: Add a subtle border that appears on hover */}
              <div className={`
                absolute inset-0 border-2 border-transparent rounded-xl
                transition-all duration-300
                ${hoveredIndex === index ? 'border-white/30' : ''}
              `} />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            More Features
          </button>
        </div>
      </div>
    </section>
  )
}

export default FeaturesShowcase
