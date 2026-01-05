import React, { useState } from 'react'
import { FaQuoteLeft, FaStar } from 'react-icons/fa'

const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Daniel Getachew",
      role: "IT Manager, Commercial Bank",
      company: "Commercial Bank of Ethiopia",
      content: "M Computer Services provided our bank with 200+ desktop computers and full networking infrastructure. Their professional setup and 24/7 support have been exceptional. Highly recommended for enterprise solutions.",
      rating: 5,
      date: "December 2023"
    },
    {
      name: "Sarah Mengistu",
      role: "Operations Director",
      company: "Ethiopian Airlines IT Department",
      content: "We've been working with M Computer Services for 5 years. Their reliability, technical expertise, and after-sales support are unmatched in Ethiopia. They understand enterprise IT needs perfectly.",
      rating: 5,
      date: "October 2023"
    },
    {
      name: "Michael Tesfaye",
      role: "CEO",
      company: "Addis Tech Solutions",
      content: "As an IT company ourselves, we're particular about our suppliers. M Computer Services consistently delivers high-quality hardware on time. Their warranty service is prompt and professional.",
      rating: 5,
      date: "January 2024"
    },
    {
      name: "Elena Bekele",
      role: "School Principal",
      company: "International School of Addis",
      content: "They equipped our entire computer lab with 50 high-performance systems. The installation was smooth, and they provided excellent training for our staff. Great service for educational institutions.",
      rating: 5,
      date: "August 2023"
    },
    {
      name: "Thomas Girma",
      role: "Hospital Administrator",
      company: "St. Paul's Hospital",
      content: "Medical IT requires reliability. M Computer Services provided our hospital with specialized systems that have been running flawlessly for 2 years. Their emergency support is available 24/7.",
      rating: 5,
      date: "March 2024"
    }
  ]

  return (
    <section className="py-8 md:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-todas-primary/10 text-todas-primary text-sm font-semibold mb-4">
            Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-todas-text-dark mb-6">
            What Our <span className="text-todas-primary">Clients Say</span>
          </h2>
          <p className="text-lg text-todas-gray max-w-2xl mx-auto">
            Some impressions from our customers! Please read what our clients say about our services and products.
          </p>
        </div>

        {/* Main testimonial display */}
        <div className="bg-gradient-to-br from-todas-light-bg to-white rounded-3xl p-8 md:p-12 mb-12">
          <div className="flex flex-col lg:flex-row items-start">
            {/* Quote icon */}
            <div className="text-todas-primary mb-8 lg:mb-0 lg:mr-8">
              <FaQuoteLeft className="w-16 h-16" />
            </div>
            
            {/* Testimonial content */}
            <div className="flex-1">
              <p className="text-2xl md:text-3xl text-todas-text-dark font-medium mb-8 leading-relaxed">
                "{testimonials[activeTestimonial].content}"
              </p>
              
              {/* Rating */}
              <div className="flex items-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="w-6 h-6 text-yellow-500 mr-1" />
                ))}
                <span className="ml-3 text-lg font-semibold text-todas-text-dark">
                  {testimonials[activeTestimonial].rating}.0/5.0
                </span>
              </div>
              
              {/* Client info */}
              <div className="flex items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-todas-primary to-todas-secondary flex items-center justify-center text-white text-xl font-bold mr-6">
                  {testimonials[activeTestimonial].name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-todas-text-dark">
                    {testimonials[activeTestimonial].name}
                  </h4>
                  <p className="text-todas-gray">
                    {testimonials[activeTestimonial].role}
                  </p>
                  <p className="text-todas-primary font-medium">
                    {testimonials[activeTestimonial].company}
                  </p>
                  <p className="text-sm text-todas-gray mt-1">
                    {testimonials[activeTestimonial].date}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial navigation dots */}
        <div className="flex justify-center space-x-3 mb-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === activeTestimonial 
                  ? 'bg-todas-primary w-10' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`View testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Additional testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div 
              key={index}
              className={`bg-white rounded-2xl p-8 border border-todas-gray-border hover:border-todas-primary transition-all duration-300 hover:shadow-xl ${
                index === activeTestimonial ? 'ring-2 ring-todas-primary' : ''
              }`}
              onClick={() => setActiveTestimonial(index)}
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-todas-primary to-todas-secondary flex items-center justify-center text-white font-bold mr-4">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-todas-text-dark">{testimonial.name}</h4>
                  <p className="text-sm text-todas-gray">{testimonial.role}</p>
                </div>
              </div>
              
              <p className="text-todas-gray mb-6 line-clamp-3">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="w-4 h-4 text-yellow-500 mr-1" />
                  ))}
                </div>
                <span className="text-sm text-todas-gray">{testimonial.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-8">
          <button className="border-2 border-todas-primary text-todas-primary px-10 py-4 rounded-xl font-semibold hover:bg-todas-primary hover:text-white transition-all duration-300 text-lg">
            Read More Testimonials
          </button>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
