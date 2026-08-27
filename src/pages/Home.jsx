import HeroSection from '../components/HeroSection'
import Statement from '../components/Statement'
import ProblemSection from '../components/ProblemSection'
import WhyGesturly from '../components/WhyGesturly'
import TechPipeline from '../components/TechPipeline'
import TargetSectors from '../components/TargetSectors'
import GlobalValidation from '../components/GlobalValidation'
import Deployment from '../components/Deployment'
import AboutSection from '../components/AboutSection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <Statement />
      <ProblemSection />
      <WhyGesturly />
      <TechPipeline />
      <TargetSectors />
      <GlobalValidation />
      <Deployment />
      <AboutSection />
    </>
  )
}
