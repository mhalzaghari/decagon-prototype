const steps = [
  { num: 1, label: 'Baseline' },
  { num: 2, label: 'Findings' },
]

export default function Stepper({ currentStep }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {steps.map((step, i) => {
        const isComplete = step.num < currentStep
        const isCurrent = step.num === currentStep
        const isFuture = step.num > currentStep

        return (
          <div key={step.num} className="flex items-center">
            {/* Step Circle + Label */}
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300
                  ${isComplete ? 'bg-[#7C6FF7] text-white' : ''}
                  ${isCurrent ? 'bg-[#7C6FF7] text-white ring-4 ring-[#7C6FF7]/20' : ''}
                  ${isFuture ? 'bg-neutral-200 text-neutral-400' : ''}
                `}
              >
                {isComplete ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7L5.5 10L11.5 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : (
                  step.num
                )}
              </div>
              <span
                className={`text-sm font-medium transition-colors
                  ${isCurrent ? 'text-[#0A0A0A]' : ''}
                  ${isComplete ? 'text-[#555555]' : ''}
                  ${isFuture ? 'text-neutral-400' : ''}
                `}
              >
                {step.label}
              </span>
            </div>

            {/* Connector Line */}
            {i < steps.length - 1 && (
              <div
                className={`w-16 h-[2px] mx-3 transition-colors duration-300 rounded-full
                  ${step.num < currentStep ? 'bg-[#7C6FF7]' : 'bg-neutral-200'}
                `}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
