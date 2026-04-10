import Sidebar from '../components/layout/Sidebar'

export default function StubPage({ title, description }) {
  return (
    <div className="min-h-screen flex">
      <Sidebar />

      <main className="ml-[240px] flex-1 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-14 h-14 bg-neutral-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <div className="w-6 h-6 rounded-full border-2 border-neutral-300" />
          </div>
          <h1 className="text-2xl font-[800] tracking-[-0.02em] text-[#0A0A0A] mb-2">
            {title}
          </h1>
          <p className="text-sm text-[#555555] mb-2">{description}</p>
          <p className="text-xs text-[#999999]">Coming in a future screen of the prototype</p>
        </div>
      </main>
    </div>
  )
}
