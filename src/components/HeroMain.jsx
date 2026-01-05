import React, { useState, useEffect } from 'react'
import { FaDesktop, FaVideo, FaNetworkWired, FaTools, FaComments, FaMicrochip, FaMemory, FaHdd, FaTv, FaBolt, FaLaptop, FaImage, FaCheck } from 'react-icons/fa'

const HeroMain = () => {
  const services = [
    {
      id: 1,
      type: "Desktop",
      title: "Desktop Computer Sales",
      subtitle: "HP ProDesk 400 G9 SFF",
      description: "High-performance business desktop computer for professional office environments.",
      icon: <FaDesktop className="w-10 h-10" />,
      imageUrl: "/images/hp-prodesk.jpg",  // Updated path
      fallbackEmoji: "🖥️",
      specs: [
        "Intel Core i7 12th Gen",
        "8GB RAM (Expandable)",
        "512GB PCIe NVMe SSD", 
        "Dual 4K Display Support"
      ],
      features: [
        "Small Form Factor Design",
        "Windows 11 Professional",
        "3-Year Business Warranty"
      ],
      price: "ETB 45,000+",
      color: "from-blue-500 to-blue-600"
    },
    {
      id: 2,
      type: "Laptop", 
      title: "Laptop Computer Sales",
      subtitle: "HP 15 Laptop - 10th Gen i5",
      description: "Sleek and portable laptop for mobile professionals and students.",
      icon: <FaLaptop className="w-10 h-10" />,
      imageUrl: "/images/hp-15-laptop.jpg",  // Updated path
      fallbackEmoji: "💻",
      specs: [
        "Intel Core i5-10210U",
        "8GB DDR4 RAM",
        "512GB PCIe SSD",
        "15.6\" HD Display"
      ],
      features: [
        "All-Day Battery Life",
        "Lightweight Design", 
        "Windows 11 Home",
        "Fast Wi-Fi 6"
      ],
      price: "ETB 38,000+",
      color: "from-indigo-500 to-purple-600"
    },
    {
      id: 3,
      title: "CCTV Installation",
      description: "Professional security camera systems for homes and businesses.",
      icon: <FaVideo className="w-10 h-10" />,
      fallbackEmoji: "📹",
      details: ["HD & 4K Camera Systems", "Remote Monitoring", "Night Vision", "Mobile App Access"],
      color: "from-green-500 to-emerald-600"
    },
    {
      id: 4,
      title: "Computer Networking",
      description: "Complete network infrastructure setup and configuration.",
      icon: <FaNetworkWired className="w-10 h-10" />,
      fallbackEmoji: "🌐",
      details: ["Wi-Fi Networks", "Office Cabling", "Network Security", "VPN Configuration"],
      color: "from-purple-500 to-indigo-600"
    },
    {
      id: 5,
      title: "Computer Maintenance",
      description: "Regular maintenance, repairs, and troubleshooting services.",
      icon: <FaTools className="w-10 h-10" />,
      fallbackEmoji: "🔧",
      details: ["Hardware Repairs", "Software Updates", "Virus Removal", "Data Recovery"],
      color: "from-orange-500 to-amber-600"
    },
    {
      id: 6,
      title: "Consultancy Service",
      description: "IT strategy, planning, and digital transformation consulting.",
      icon: <FaComments className="w-10 h-10" />,
      fallbackEmoji: "📋",
      details: ["IT Audits", "System Design", "Digital Strategy", "Training"],
      color: "from-red-500 to-pink-600"
    }
  ]

  const [currentSlide, setCurrentSlide] = useState(0)
  const [imageErrors, setImageErrors] = useState({})

  // Auto-rotate slides every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % services.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [services.length])

  const handleImageError = (id) => {
    setImageErrors(prev => ({ ...prev, [id]: true }))
  }

  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-6 md:py-8">
        {/* Main slideshow container */}
        <div className="relative">
          {/* Slides container */}
          <div className="overflow-hidden rounded-xl">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {services.map((service) => (
                <div 
                  key={service.id}
                  className="w-full flex-shrink-0"
                >
                  {/* COMPACT LAYOUT: Image on LEFT, Content on RIGHT */}
                  <div className="flex flex-col lg:flex-row bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                    {/* LEFT SIDE - IMAGE (Now on left) */}
                    <div className={`lg:w-2/5 p-6 flex flex-col justify-center ${service.id <= 2 ? 'order-first' : ''}`}>
                      <div className="aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center">
                        {service.id <= 2 ? (
                          // Computer sales - try to show actual image
                          !imageErrors[service.id] ? (
                            <img 
                              src={service.imageUrl} 
                              alt={service.subtitle}
                              className="w-full h-full object-contain p-4"
                              onError={() => handleImageError(service.id)}
                              loading="lazy"
                            />
                          ) : (
                            // Fallback if image errors
                            <div className="text-center p-6">
                              <div className="text-5xl mb-4">
                                {service.fallbackEmoji}
                              </div>
                              <div className="text-white font-medium">
                                {service.type} Image
                              </div>
                              <div className="text-white/60 text-sm mt-2">
                                Check image at: {service.imageUrl}
                              </div>
                            </div>
                          )
                        ) : (
                          // Other services - emoji placeholder
                          <div className="text-center p-6">
                            <div className="text-6xl mb-4">
                              {service.fallbackEmoji}
                            </div>
                            <div className="text-white font-medium">
                              {service.title}
                            </div>
                          </div>
                        )}
                      </div>
                      
                      {/* Price tag for computer sales */}
                      {(service.id === 1 || service.id === 2) && (
                        <div className="mt-4 p-3 bg-white/10 rounded-lg text-center">
                          <div className="text-sm text-white/70">Starting Price</div>
                          <div className="text-2xl font-bold">{service.price}</div>
                        </div>
                      )}
                    </div>

                    {/* RIGHT SIDE - CONTENT (Now on right) */}
                    <div className={`lg:w-3/5 p-6 flex flex-col justify-center bg-gradient-to-br ${service.color} rounded-r-xl`}>
                      <div className="flex items-center mb-4">
                        <div className="mr-4">
                          {service.icon}
                        </div>
                        <div>
                          <div className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full inline-block">
                            {service.type || "Service"}
                          </div>
                        </div>
                      </div>
                      
                      <h2 className="text-2xl md:text-3xl font-bold mb-2">
                        {service.title}
                      </h2>
                      
                      {service.subtitle && (
                        <h3 className="text-lg font-semibold mb-3 text-white/90">
                          {service.subtitle}
                        </h3>
                      )}
                      
                      <p className="text-white/90 mb-4">
                        {service.description}
                      </p>
                      
                      {/* Content based on service type */}
                      {service.id <= 2 ? (
                        // Computer sales - specs and features
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                          <div>
                            <h4 className="font-bold mb-2 flex items-center">
                              <FaMicrochip className="mr-2" /> Specifications
                            </h4>
                            <ul className="space-y-2">
                              {service.specs.map((spec, idx) => (
                                <li key={idx} className="flex items-start text-sm">
                                  <FaCheck className="w-3 h-3 mt-1 mr-2 text-white/70" />
                                  <span>{spec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-bold mb-2">Key Features</h4>
                            <ul className="space-y-2">
                              {service.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start text-sm">
                                  <FaCheck className="w-3 h-3 mt-1 mr-2 text-white/70" />
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ) : (
                        // Other services - details list
                        <div className="mb-6">
                          <h4 className="font-bold mb-3">Service Includes:</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {service.details.map((detail, idx) => (
                              <div key={idx} className="flex items-start text-sm">
                                <FaCheck className="w-3 h-3 mt-1 mr-2 text-white/70" />
                                <span>{detail}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {/* Call to Action Button */}
                      <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-white/30">
                        <div className="mb-3 sm:mb-0">
                          <div className="text-sm text-white/70">
                            {service.id <= 2 ? "Ready to purchase?" : "Need this service?"}
                          </div>
                        </div>
                        <button className="border-2 border-white text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 whitespace-nowrap">
                          {service.id <= 2 ? "Buy Now" : "Request Quote"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Slide indicators (dots) */}
          <div className="flex justify-center mt-6 space-x-2">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide 
                    ? 'bg-white w-6' 
                    : 'bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`Go to ${services[index].title}`}
              />
            ))}
          </div>
        </div>

        {/* Quick service links - More compact */}
        <div className="mt-8 pt-6 border-t border-white/30">
          <h3 className="text-lg font-bold text-center mb-4">Our Services</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {services.map((service, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`px-3 py-1.5 rounded-md font-medium transition-all duration-300 text-xs ${
                  index === currentSlide
                    ? 'bg-white text-blue-600'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {service.type || service.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroMain
