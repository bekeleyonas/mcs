import React, { useState, useEffect } from 'react'
import { FaMicrochip, FaMemory, FaHdd, FaBolt, FaWifi, FaPrint, FaArrowRight } from 'react-icons/fa'

const Hero = () => {
  const products = [
    {
      id: 1,
      name: "Dell OptiPlex Business Desktop",
      description: "High-performance workstation for enterprise use",
      specs: [
        { icon: <FaMicrochip />, text: "Intel Core i7-13700" },
        { icon: <FaMemory />, text: "32GB DDR5 RAM" },
        { icon: <FaHdd />, text: "1TB NVMe SSD" },
        { icon: <FaBolt />, text: "NVIDIA RTX A2000" }
      ],
      icon: "🖥️"
    },
    {
      id: 2,
      name: "HP EliteBook Laptop",
      description: "Ultra-portable business laptop with all-day battery",
      specs: [
        { icon: <FaMicrochip />, text: "Intel Core i5-1345U" },
        { icon: <FaMemory />, text: "16GB LPDDR5" },
        { icon: <FaHdd />, text: "512GB SSD" },
        { icon: <FaWifi />, text: "Wi-Fi 6E" }
      ],
      icon: "💻"
    },
    {
      id: 3,
      name: "Epson WorkForce Printer",
      description: "Professional multifunction printer for office use",
      specs: [
        { icon: <FaPrint />, text: "45 ppm Color Printing" },
        { icon: <FaWifi />, text: "Wireless & Ethernet" },
        { icon: <FaBolt />, text: "Auto-Duplex Printing" },
        { icon: <FaBolt />, text: "High-Yield Cartridges" }
      ],
      icon: "🖨️"
    }
  ]

  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % products.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [products.length])

  return (
    <section className="relative py-12 md:py-20 bg-white">
      <div className="container-site">
        {/* Simple title only */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-navy">
            Latest IT Products
          </h1>
          <p className="text-gray-600 mt-4">Desktops, Laptops & Printers</p>
        </div>

        {/* Product slider */}
        <div className="relative">
          {/* Slides container */}
          <div className="overflow-hidden rounded-2xl shadow-xl border border-gray-200">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {products.map((product) => (
                <div 
                  key={product.id}
                  className="w-full flex-shrink-0"
                >
                  <div className="flex flex-col lg:flex-row">
                    {/* Left side - Product image */}
                    <div className="lg:w-1/2 p-12 flex items-center justify-center bg-deepblue">
                      <div className="text-center">
                        <div className="text-8xl mb-6 text-white">{product.icon}</div>
                        <p className="text-white/80">High-resolution image</p>
                      </div>
                    </div>

                    {/* Right side - Product details */}
                    <div className="lg:w-1/2 p-12 bg-white">
                      <div>
                        <h2 className="text-2xl font-bold text-navy mb-4">
                          {product.name}
                        </h2>
                        
                        <p className="text-gray-600 mb-8">
                          {product.description}
                        </p>

                        {/* Specifications */}
                        <div className="grid grid-cols-2 gap-4 mb-10">
                          {product.specs.map((spec, index) => (
                            <div key={index} className="flex items-center space-x-3">
                              <div className="text-success">
                                {spec.icon}
                              </div>
                              <span className="text-gray-700">{spec.text}</span>
                            </div>
                          ))}
                        </div>

                        {/* Call to action */}
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm text-gray-500">Starting from</div>
                            <div className="text-2xl font-bold text-accent">ETB 45,000</div>
                          </div>
                          <button className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-800 transition-colors">
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + products.length) % products.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 p-3 rounded-full shadow-lg transition-all border border-gray-300"
            aria-label="Previous product"
          >
            <span className="text-navy">←</span>
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % products.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 p-3 rounded-full shadow-lg transition-all border border-gray-300"
            aria-label="Next product"
          >
            <span className="text-navy">→</span>
          </button>

          {/* Slide indicators */}
          <div className="flex justify-center mt-6 space-x-3">
            {products.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-10 h-2 rounded-full transition-all ${
                  index === currentSlide 
                    ? 'bg-accent' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to product ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
