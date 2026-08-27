import PageHeader from '../components/PageHeader'
import AboutSection from '../components/AboutSection'

export default function About() {
  return (
    <>
      <PageHeader
        kicker="About Us"
        title="Building a country with zero communication barriers."
        description="Gesturly began with a simple observation: accessibility policy exists almost everywhere, and accessibility rarely arrives in the room."
      />
      <AboutSection />
    </>
  )
}
