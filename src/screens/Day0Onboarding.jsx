import { useState } from 'react'
import Sidebar from '../components/layout/Sidebar'
import Stepper from '../components/ui/Stepper'
import Step1Import from './steps/Step1Import'
import Step2Baseline from './steps/Step2Baseline'
import Step3Findings from './steps/Step3Findings'

export default function Day0Onboarding() {
  // phase: 'import' (platform picker + loading), then 'steps' (Baseline → Findings)
  const [phase, setPhase] = useState('import')
  const [step, setStep] = useState(1)

  const handleImportDone = () => {
    setPhase('steps')
    setStep(1)
  }

  const goNext = () => setStep(s => Math.min(s + 1, 2))

  return (
    <div className="min-h-screen flex">
      <Sidebar />

      <main className="ml-[240px] flex-1 min-h-screen bg-[#F7F7F7]">
        <div className="max-w-[700px] mx-auto pt-10 px-8">
          {phase === 'steps' && <Stepper currentStep={step} />}
        </div>

        <div className="max-w-[700px] mx-auto px-8 pb-16">
          {phase === 'import' && <Step1Import onNext={handleImportDone} />}
          {phase === 'steps' && step === 1 && <Step2Baseline onNext={goNext} />}
          {phase === 'steps' && step === 2 && <Step3Findings />}
        </div>
      </main>
    </div>
  )
}
