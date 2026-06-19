import PDBViewer from './PDBViewer'

const METRICS = [
  { label: 'pLDDT Score', value: '87.4', unit: '/ 100', color: 'text-slate-700' },
  { label: 'TM-Score', value: '0.92', unit: '', color: 'text-slate-700' },
  { label: 'Residues Modelled', value: '312', unit: ' / 312', color: 'text-slate-700' },
  { label: 'Chain Coverage', value: '100', unit: '%', color: 'text-slate-700' },
]

export default function VaxpipeSetup({ onNext, onBack }) {
  return (
    <div className="flex flex-col items-center gap-8">
      {/* Success banner */}
      <div className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-6 flex items-start gap-4">
        <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-sm" style={{backgroundColor: '#00244F'}}>
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-bold" style={{color: '#00244F'}}>Structure prediction complete</h2>
          <p className="text-sm text-slate-600 mt-0.5">
            The 3D protein structure has been successfully predicted. Quality metrics look excellent — you are ready to launch the Vaxpipe design module.
          </p>
        </div>
      </div>

      {/* Quality metrics */}
      <div className="w-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-semibold text-slate-900 text-sm">Structure Quality Report</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-slate-100">
          {METRICS.map(({ label, value, unit, color }) => (
            <div key={label} className="p-5 text-center">
              <div className={`text-2xl font-bold ${color}`}>
                {value}<span className="text-base font-medium text-slate-400">{unit}</span>
              </div>
              <div className="text-xs text-slate-500 mt-1 font-medium">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 3D Structure Preview */}
      <div className="w-full">
        <PDBViewer
          pdbData="/3JCL.pdb"
          title="3D Structure Preview"
          height="400px"
        />
      </div>

      {/* Launch button */}
      <div className="w-full flex flex-col items-center gap-3">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-3 text-slate-600 hover:text-slate-700 hover:bg-slate-50 rounded-xl font-medium text-base transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back
          </button>
          <button
            type="button"
            onClick={onNext}
            className="flex items-center gap-3 px-8 py-3.5 text-white rounded-xl font-semibold text-base shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer"
            style={{backgroundColor: '#00244F'}}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            Launch Vaxpipe
          </button>
        </div>
        <p className="text-xs text-slate-400">
          Launches ProteinMPNN → InterfaceDesign → ESM → ProliNNator pipeline
        </p>
      </div>
    </div>
  )
}
