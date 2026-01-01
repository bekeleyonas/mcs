import React from 'react'
import { FaMicrochip, FaBolt, FaTachometerAlt, FaCogs } from 'react-icons/fa'

const PerformanceStats = () => {
  const stats = [
    {
      icon: <FaMicrochip className="w-8 h-8" />,
      value: "i9",
      label: "Processor Series",
      description: "Latest Intel Core i9 processors"
    },
    {
      icon: <FaBolt className="w-8 h-8" />,
      value: "64GB",
      label: "Max RAM",
      description: "Expandable memory for heavy workloads"
    },
    {
      icon: <FaTachometerAlt className="w-8 h-8" />,
      value: "5.0GHz",
      label: "Max Speed",
      description: "Turbo boost technology"
    },
    {
      icon: <FaCogs className="w-8 h-8" />,
      value: "8 Core",
      label: "Processing Cores",
      description: "Multi-core performance"
    }
  ]

  return (
    <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
      <div className="container-site">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            The Power of Business Computing
          </h2>
          <p className="text-white/90 max-w-2xl mx-auto">
            Experience the performance of enterprise-grade hardware combined with 
            the reliability and support of professional IT services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20"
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
              
              <p className="text-white/80">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Explore Our Computers
          </button>
        </div>
      </div>
    </section>
  )
}

export default PerformanceStats
