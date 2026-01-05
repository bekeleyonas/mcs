import React from 'react'
import { FaMicrochip, FaBolt, FaTachometerAlt, FaCogs } from 'react-icons/fa'

const PowerOfX8 = () => {
  const stats = [
    {
      icon: <FaMicrochip className="w-10 h-10" />,
      value: "i9",
      label: "Processor Series",
      description: "Latest Intel Core i9 processors for maximum performance"
    },
    {
      icon: <FaBolt className="w-10 h-10" />,
      value: "64GB",
      label: "Max RAM",
      description: "Expandable memory for heavy workloads and multitasking"
    },
    {
      icon: <FaTachometerAlt className="w-10 h-10" />,
      value: "5.0GHz",
      label: "Max Speed",
      description: "Turbo boost technology for intensive applications"
    },
    {
      icon: <FaCogs className="w-10 h-10" />,
      value: "8 Core",
      label: "Processing Cores",
      description: "Multi-core performance for parallel processing"
    }
  ]

  return (
    <section className="py-8 md:py-12 bg-gradient-to-r from-todas-primary to-todas-secondary text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Left column - Main content */}
          <div className="lg:w-1/2 mb-12 lg:mb-0 lg:pr-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              The Power of <br />
              <span className="text-white">Business Computing</span>
            </h2>
            
            <p className="text-white/90 text-lg mb-8 max-w-xl">
              Experience the performance of enterprise-grade hardware combined with 
              the reliability and support of professional IT services. Our systems 
              are designed for demanding business environments.
            </p>
            
            <button className="bg-white text-todas-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl">
              Explore Our Computers
            </button>
          </div>
          
          {/* Right column - Stats */}
          <div className="lg:w-1/2">
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center hover:bg-white/15 transition-all duration-300"
                >
                  <div className="text-white mb-4 flex justify-center">
                    {stat.icon}
                  </div>
                  
                  <div className="text-4xl font-bold mb-2">
                    {stat.value}
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3">
                    {stat.label}
                  </h3>
                  
                  <p className="text-white/80 text-sm">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>
            
            {/* Performance note */}
            <div className="mt-8 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <p className="text-white/90 text-center">
                <span className="font-semibold">All systems come with:</span> 3-year warranty, 
                24/7 technical support, and free on-site setup in Addis Ababa.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PowerOfX8
