import React from 'react'
import Header from './components/Header'
import HeroMain from './components/HeroMain'
import HeroServicesBar from './components/HeroServicesBar'
import FeaturesShowcase from './components/FeaturesShowcase'
import PowerOfX8 from './components/PowerOfX8'
import IndustriesSection from './components/IndustriesSection'
import DistributorsStats from './components/DistributorsStats'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Header is fixed h-24, so we need pt-24 to push content down */}
      <div className="pt-24">
        <HeroMain />
        <HeroServicesBar />
        <FeaturesShowcase />
        <PowerOfX8 />
        <IndustriesSection />
        <DistributorsStats />
        <Testimonials />
        <Footer />
      </div>
    </div>
  )
}

export default App
