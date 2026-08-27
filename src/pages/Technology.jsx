import PageHeader from '../components/PageHeader'
import TechPipeline from '../components/TechPipeline'

export default function Technology() {
  return (
    <>
      <PageHeader
        kicker="Technology"
        title="How Gesturly turns speech into signing."
        description="A coordinate-driven pipeline that runs end to end inside a standard browser tab — no plugin, no GPU workstation, no native app."
      />
      <TechPipeline />
    </>
  )
}
