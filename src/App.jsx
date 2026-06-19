import { useState } from 'react'
import LandingPage from './components/LandingPage'
import EngineSelection from './components/EngineSelection'
import StructureLoading from './components/StructureLoading'
import VaxpipeSetup from './components/VaxpipeSetup'
import VaxpipeRunning from './components/VaxpipeRunning'
import ResultsDashboard from './components/ResultsDashboard'

const PHASE_LABELS = ['Input', 'Engine', 'Prediction', 'Setup', 'Running', 'Results']

export default function App() {
  const [phase, setPhase] = useState(1)
  const [fastaSequence, setFastaSequence] = useState('')
  const [selectedEngine, setSelectedEngine] = useState('AlphaFold')

  const goBack = () => {
    if (phase > 1) {
      setPhase(phase - 1)
    }
  }

  const renderPhase = () => {
    switch (phase) {
      case 1: return (
        <LandingPage
          sequence={fastaSequence}
          setSequence={setFastaSequence}
          onNext={() => setPhase(2)}
        />
      )
      case 2: return (
        <EngineSelection
          engine={selectedEngine}
          setEngine={setSelectedEngine}
          onNext={() => setPhase(3)}
          onBack={goBack}
        />
      )
      case 3: return <StructureLoading engine={selectedEngine} onComplete={() => setPhase(4)} onBack={goBack} />
      case 4: return <VaxpipeSetup onNext={() => setPhase(5)} onBack={goBack} />
      case 5: return <VaxpipeRunning onComplete={() => setPhase(6)} onBack={goBack} />
      case 6: return <ResultsDashboard onBack={goBack} />
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center shadow-sm" style={{backgroundColor: '#00244F'}}>
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <span className="font-semibold text-base leading-none block" style={{color: '#00244F'}}>Vaccine Design Agent</span>
              <span className="text-xs text-slate-500 font-medium tracking-wide">VAXPIPE · CEPI</span>
            </div>
          </div>

          <nav className="flex items-center gap-0.5">
            {PHASE_LABELS.map((label, i) => {
              const p = i + 1
              const isActive = phase === p
              const isDone = phase > p
              return (
                <div key={p} className="flex items-center">
                  <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                    isActive ? 'text-white shadow-sm' : isDone ? 'text-slate-600' : 'text-slate-400'
                  }`} style={isActive ? {backgroundColor: '#00244F'} : {}}>
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      isDone ? 'bg-slate-100 text-slate-600' : isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-400'
                    }`}>
                      {isDone ? '✓' : p}
                    </span>
                    <span className="hidden sm:inline">{label}</span>
                  </div>
                  {p < 6 && <div className={`w-3 h-px mx-0.5 ${phase > p ? 'bg-slate-300' : 'bg-slate-200'}`} />}
                </div>
              )
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-10">
        {renderPhase()}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4">
        <p className="text-center text-xs text-slate-400">
          Vaccine Design Agent · Internal Prototype · v0.0.1
        </p>
      </footer>
    </div>
  )
}
