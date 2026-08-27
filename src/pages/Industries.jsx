import PageHeader from '../components/PageHeader'
import TargetSectors from '../components/TargetSectors'
import GlobalValidation from '../components/GlobalValidation'

export default function Industries() {
  return (
    <>
      <PageHeader
        kicker="Industries"
        title="Wherever people are spoken to, someone is being left out."
        description="Gesturly serves any organisation that values equal participation — from lecture halls to bank counters to emergency desks."
      />
      <TargetSectors />
      <GlobalValidation />
    </>
  )
}
