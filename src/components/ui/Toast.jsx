import { useState, useEffect } from 'react'

export default function Toast({ message, onDismiss }) {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true)
      setTimeout(onDismiss, 300)
    }, 3000)
    return () => clearTimeout(timer)
  }, [onDismiss])

  return (
    <div className={`fixed bottom-6 right-6 z-[100] ${exiting ? 'animate-toast-out' : 'animate-toast-in'}`}>
      <div className="bg-[#0A0A0A] text-white text-sm font-medium px-5 py-3 rounded-2xl shadow-lg flex items-center gap-2">
        <span className="text-[#16A34A]">✓</span>
        {message}
      </div>
    </div>
  )
}
