import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import FeaturesShowcase from './components/FeaturesShowcase'
import StatsBar from './components/StatsBar'
import ServiceCards from './components/ServiceCards'
import PerformanceStats from './components/PerformanceStats'
import StatsSection from './components/StatsSection'
import ServicePromises from './components/ServicePromises'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <FeaturesShowcase />
      <StatsBar />
      <ServiceCards />
      <PerformanceStats />
      <StatsSection />
      <ServicePromises />
      
      <footer className="bg-gray-900 text-white py-8">
        <div className="container-site text-center">
          <p>Contact: +251 911 234 567</p>
        </div>
      </footer>
    </div>
  )
}

export default App
