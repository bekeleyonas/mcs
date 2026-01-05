import React from 'react'
import { FaSmile, FaShoppingCart, FaStore, FaMapMarkerAlt } from 'react-icons/fa'

const DistributorsStats = () => {
  const stats = [
    {
      icon: <FaSmile className="w-10 h-10" />,
      value: "100%",
      label: "Satisfaction",
      description: "Happy customers across Ethiopia",
      change: "+",
      color: "text-green-500"
    },
    {
      icon: <FaShoppingCart className="w-10 h-10" />,
      value: "500+",
      label: "Systems Deployed",
      description: "Computers and networks installed",
      change: "+",
      color: "text-blue-500"
    },
    {
      icon: <FaStore className="w-10 h-10" />,
      value: "2000+",
      label: "Product Sales",
      description: "Hardware and software sold",
      change: "+",
      color: "text-purple-500"
    },
    {
      icon: <FaMapMarkerAlt className="w-10 h-10" />,
      value: "3",
      label: "Service Locations",
      description: "Across major cities",
      change: "+",
      color: "text-orange-500"
    }
  ]

  return (
    <section className="py-8 md:py-12 bg-todas-light-bg">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-todas-text-dark mb-6">
            Our Reach & <span className="text-todas-primary">Impact</span>
          </h2>
          <p className="text-lg text-todas-gray max-w-2xl mx-auto">
            Serving businesses across Ethiopia with reliable IT solutions and professional support.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className={`mb-6 flex justify-center ${stat.color}`}>
                {stat.icon}
              </div>
              
              <div className="flex items-center justify-center mb-3">
                <span className="text-5xl font-bold text-todas-text-dark">
                  {stat.value}
                </span>
                <span className="text-2xl font-semibold text-green-500 ml-2">
                  {stat.change}
                </span>
              </div>
              
              <h3 className="text-2xl font-semibold text-todas-text-dark mb-3">
                {stat.label}
              </h3>
              
              <p className="text-todas-gray">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Distributors CTA */}
        <div className="bg-gradient-to-r from-todas-primary to-todas-secondary rounded-3xl p-12 text-white text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold mb-6">
              Find M Computer Services
            </h3>
            <p className="text-white/90 text-lg mb-8">
              Our service partners bring unique skills and knowledge to customers across Ethiopia. 
              Whether you need on-site support, hardware delivery, or consulting services, 
              we have you covered.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold text-xl mb-2">Addis Ababa</h4>
                <p className="text-white/80">Main Office & Showroom</p>
                <p className="text-sm text-white/70 mt-2">Bole, Next to Friendship Center</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold text-xl mb-2">Dire Dawa</h4>
                <p className="text-white/80">Service Center</p>
                <p className="text-sm text-white/70 mt-2">Near City Administration</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold text-xl mb-2">Bahir Dar</h4>
                <p className="text-white/80">Service Center</p>
                <p className="text-sm text-white/70 mt-2">Lake Tana Area</p>
              </div>
            </div>
            
            <button className="bg-white text-todas-primary px-10 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 text-lg shadow-lg">
              Find a Service Center
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DistributorsStats
