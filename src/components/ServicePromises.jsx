import React from 'react'

const ServicePromises = () => {
  const services = [
    { 
      title: "Fast Delivery", 
      description: "Quick delivery across Addis Ababa. We ensure your computer hardware reaches you within 24-48 hours.",
      details: ["Free delivery in Addis", "24-48 hour delivery", "Professional installation available"]
    },
    { 
      title: "30-Day Warranty", 
      description: "Full warranty on all computer sales. Free repairs or replacements within 30 days of purchase.",
      details: ["Full hardware warranty", "Free technical support", "Quick replacement service"]
    },
    { 
      title: "24/7 Support", 
      description: "Round-the-clock technical support for all our products. Call us anytime for assistance.",
      details: ["Phone support available", "On-site service", "Remote assistance"]
    }
  ];

  const productCategories = [
    {
      name: "Business Computers",
      items: ["Dell OptiPlex", "HP ProDesk", "Lenovo ThinkCentre", "Custom Workstations"]
    },
    {
      name: "Laptops",
      items: ["Dell Latitude", "HP EliteBook", "Lenovo ThinkPad", "Gaming Laptops"]
    },
    {
      name: "Accessories",
      items: ["Monitors", "Keyboards & Mice", "Networking Equipment", "Storage Solutions"]
    }
  ];

  return (
    <section id="services" className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Complete <span className="text-primary">Computer Sales</span> & Support
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide comprehensive computer solutions for businesses and individuals in Ethiopia. 
            From hardware sales to ongoing support, we've got you covered.
          </p>
        </div>

        {/* Service Promises */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl mb-6">
                {index + 1}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.details.map((detail, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-secondary rounded-full mr-3"></span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Product Categories */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Our <span className="text-primary">Product Range</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {productCategories.map((category, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6 hover:border-primary transition-colors">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 pb-3 border-b">
                  {category.category}
                </h4>
                <ul className="space-y-3">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <svg className="w-4 h-4 text-secondary mr-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-12 p-6 bg-gradient-to-r from-primary to-secondary rounded-xl text-center">
            <h4 className="text-2xl font-bold text-white mb-4">
              Need Custom Computer Solutions?
            </h4>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              We specialize in building custom PCs for specific business needs, gaming, 
              graphic design, and server setups.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:+251911234567" 
                className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
              >
                Call for Quote: +251 911 234 567
              </a>
              <a 
                href="#contact" 
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Request Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicePromises;
