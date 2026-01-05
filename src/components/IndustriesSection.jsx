import React from 'react'
import { FaBuilding, FaSchool, FaHospital, FaStore, FaUniversity, FaIndustry } from 'react-icons/fa'

const IndustriesSection = () => {
  const industries = [
    {
      icon: <FaBuilding className="w-10 h-10" />,
      title: "Corporate Offices",
      description: "Complete IT infrastructure for modern office environments.",
      color: "from-blue-500 to-todas-primary"
    },
    {
      icon: <FaSchool className="w-10 h-10" />,
      title: "Education",
      description: "Computer labs, networking, and educational software solutions.",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: <FaHospital className="w-10 h-10" />,
      title: "Healthcare",
      description: "Medical IT systems, data management, and secure networks.",
      color: "from-red-500 to-pink-600"
    },
    {
      icon: <FaStore className="w-10 h-10" />,
      title: "Retail",
      description: "Point-of-sale systems, inventory management, and customer service.",
      color: "from-purple-500 to-indigo-600"
    },
    {
      icon: <FaUniversity className="w-10 h-10" />,
      title: "Government",
      description: "Secure government IT systems and infrastructure solutions.",
      color: "from-yellow-500 to-amber-600"
    },
    {
      icon: <FaIndustry className="w-10 h-10" />,
      title: "Manufacturing",
      description: "Industrial computers, automation systems, and process control.",
      color: "from-gray-700 to-gray-900"
    }
  ]

  return (
    <section className="py-8 md:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-todas-primary/10 text-todas-primary text-sm font-semibold mb-4">
            Industry Solutions
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-todas-text-dark mb-6">
            What's Your <span className="text-todas-primary">Industry?</span>
          </h2>
          <p className="text-lg text-todas-gray max-w-2xl mx-auto">
            M Computer Services provides extraordinary IT solutions for various industries. 
            Check out our specialized solutions for different business sectors.
          </p>
        </div>

        {/* Industries grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl p-8 border border-todas-gray-border hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              {/* Icon with gradient background */}
              <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${industry.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <div className="text-white">
                  {industry.icon}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-todas-text-dark mb-4">
                {industry.title}
              </h3>
              
              <p className="text-todas-gray mb-6">
                {industry.description}
              </p>
              
              <button className="text-todas-primary font-semibold inline-flex items-center hover:underline">
                View Solutions
                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* CTA section */}
        <div className="mt-8 p-12 bg-gradient-to-r from-todas-primary to-todas-secondary rounded-3xl text-center text-white">
          <h3 className="text-3xl font-bold mb-6">
            Need Custom IT Solutions for Your Industry?
          </h3>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8">
            We specialize in creating tailored IT solutions for specific industry needs. 
            Contact us for a free consultation and needs assessment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+251911234567" 
              className="bg-white text-todas-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg"
            >
              Call Now: +251 911 234 567
            </a>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300">
              Request Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default IndustriesSection
