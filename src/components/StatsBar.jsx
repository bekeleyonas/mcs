import React from 'react'

const StatsBar = () => {
  return (
    <section className="py-12 bg-white">
      <div className="container-site">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="text-4xl font-bold text-primary">15+</div>
            <div className="text-gray-600 mt-2">Years Experience</div>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="text-4xl font-bold text-primary">500+</div>
            <div className="text-gray-600 mt-2">Business Clients</div>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="text-4xl font-bold text-primary">24/7</div>
            <div className="text-gray-600 mt-2">IT Support</div>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="text-4xl font-bold text-primary">100%</div>
            <div className="text-gray-600 mt-2">Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StatsBar
