import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import RegionSelection from './components/RegionSelection'
import RecommendedCrops from './components/RecommendedCrops'
import FeaturesSection from './components/FeaturesSection'
import SoilTestingCTA from './components/SoilTestingCTA'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [selectedRegion, setSelectedRegion] = useState(null)

  return (
    <div className="min-h-screen bg-neutral">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <HeroSection />
        <RegionSelection selectedRegion={selectedRegion} setSelectedRegion={setSelectedRegion} />
        <RecommendedCrops selectedRegion={selectedRegion} />
        <FeaturesSection />
        <SoilTestingCTA />
        <Footer />
      </div>
    </div>
  )
}

export default App