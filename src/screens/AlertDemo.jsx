import { useState } from 'react'
import Sidebar from '../components/layout/Sidebar'
import SlackPanel from './alert/SlackPanel'
import Toast from '../components/ui/Toast'

export default function AlertDemo() {
  const [slackState, setSlackState] = useState('initial')
  const [toast, setToast] = useState(null)

  const handleLooksRight = () => {
    setSlackState('approved')
    setToast('Added to queue from Slack')
  }

  const handleSkip = () => {
    setSlackState('skipped')
  }

  const handleReset = () => {
    setSlackState('initial')
    setToast(null)
  }

  const badgeCount = slackState === 'approved' ? 1 : 2

  return (
    <div className="min-h-screen flex">
      <Sidebar actionQueueBadge={badgeCount} />

      <main className="ml-[240px] flex-1 min-h-screen bg-white">
        <SlackPanel
          state={slackState}
          onLooksRight={handleLooksRight}
          onSkip={handleSkip}
          onReset={handleReset}
        />
      </main>

      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </div>
  )
}
