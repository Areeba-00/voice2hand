import PageHeader from '../components/PageHeader'
import Deployment from '../components/Deployment'

export default function Solutions() {
  return (
    <>
      <PageHeader
        kicker="Solutions"
        title="Three ways to deploy Gesturly."
        description="Software you open in a browser, a terminal that arrives ready to use, or an ongoing engagement that teaches the system your vocabulary."
      />
      <Deployment />
    </>
  )
}
