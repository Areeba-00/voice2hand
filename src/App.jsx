import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProblemSolution from './components/ProblemSolution'
import TargetSectors from './components/TargetSectors'
import TechPipeline from './components/TechPipeline'
import DemoSection from './components/DemoSection'
import AboutSection from './components/AboutSection'
import Footer from './components/Footer'

function App() {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-primary-200 selection:text-primary-900">
            {/* Navigation */}
            <Navbar />

            {/* Main Content Area */}
            <main>
                <HeroSection />
                <ProblemSolution />
                <TargetSectors />
                <TechPipeline />
                <DemoSection />
                <AboutSection />
            </main>

            {/* Footer */}
            <Footer />
        </div>
    )
}

export default App