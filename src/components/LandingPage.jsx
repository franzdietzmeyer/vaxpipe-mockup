const EXAMPLE_FASTA = `>sp|P68135|ACTS_HUMAN Actin, alpha skeletal muscle
MCDEDETTALVCDNGSGLVKAGFAGDDAPRAVFPSIVGRPRHQGVMVGMGQKDSYVGDEAQSKRGILTLKYPIEHGIVTNWDDMEKIWHHTFYNELR
VAPEEHPVLLTEAPLNPKANREKMTQIMFETFNTPAMYVAIQAVLSLYASGRTTGIVMDSGDGVTHTVPIYEGYALPHAILRLDLAGRDLTDYLMKIL
TERGYSFVTTAEREIVRDIKEKLCYVALDFEQEMATAASSSSLEKSYELPDGQVITIGNERFRCPEALFQPSFLGMESCGIHETTFNSIMKCDVDIRKD
LVKRLTGRDAGSSLPQ`

export default function LandingPage({ sequence, setSequence, onNext }) {
  const canProceed = sequence.trim().length > 10

  return (
    <div className="flex flex-col gap-8">
      {/* Hero */}
      <div className="text-center pt-4 pb-2">
        <div className="inline-flex items-center gap-2 bg-slate-50 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-slate-200" style={{color: '#00244F'}}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{backgroundColor: '#FF5F58'}} />
          AI-Powered Vaccine Design Pipeline
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-3 tracking-tight">
          Vaccine Design Agent
        </h1>
        <p className="text-slate-500 text-lg max-w-xl mx-auto leading-relaxed">
          Submit a protein sequence to predict its structure and generate optimised vaccine immunogen variants using the Vaxpipe AI pipeline.
        </p>
      </div>

      {/* Pipeline overview */}
      <div className="grid grid-cols-4 gap-3">
        {[
          {
            label: 'Structure\nPrediction',
            sub: 'AlphaFold · Chai · Boltz',
            svg: (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{color: '#00244F'}}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 10V11" />
              </svg>
            ),
          },
          {
            label: 'Protein\nDesign',
            sub: 'ProteinMPNN · PMPNN',
            svg: (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{color: '#00244F'}}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            ),
          },
          {
            label: 'Interface\nOptimisation',
            sub: 'Rosetta · ESM',
            svg: (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{color: '#00244F'}}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            ),
          },
          {
            label: 'Variant\nScoring',
            sub: 'Δ Total Score / REU',
            svg: (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{color: '#00244F'}}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            ),
          },
        ].map(({ svg, label, sub }) => (
          <div key={label} className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm text-center">
            <div className="flex justify-center mb-2.5">
              <div className="w-9 h-9 bg-slate-50 rounded-lg flex items-center justify-center">
                {svg}
              </div>
            </div>
            <div className="text-xs font-semibold text-slate-700 leading-snug whitespace-pre-line">{label}</div>
            <div className="text-[10px] text-slate-400 mt-1">{sub}</div>
          </div>
        ))}
      </div>

      {/* FASTA input card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Enter FASTA Sequence</h2>
            <p className="text-xs text-slate-500 mt-0.5">Paste a protein sequence in FASTA or raw amino-acid format</p>
          </div>
          <button
            type="button"
            onClick={() => setSequence(EXAMPLE_FASTA)}
            className="text-xs font-medium bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors"
            style={{color: '#00244F'}}
          >
            Load example
          </button>
        </div>

        <div className="p-6">
          <textarea
            value={sequence}
            onChange={(e) => setSequence(e.target.value)}
            placeholder={">sp|P12345|PROT_HUMAN Example protein\nMKTAYIAKQRQISFVKSHFSRQLEERLGLIEVQAPSADGHNRVECKVECLDQNFEITPH..."}
            className="w-full h-44 font-mono text-sm bg-slate-50 border border-slate-200 rounded-xl p-4 resize-none focus:outline-none focus:ring-2 focus:border-transparent text-slate-700 placeholder-slate-400 transition-all"
            style={{'--tw-ring-color': '#00244F'}}
            spellCheck={false}
          />

          <div className="flex items-center justify-between mt-4">
            <span className="text-xs text-slate-400">
              {sequence.trim() ? `${sequence.replace(/[^A-Za-z]/g, '').length} residues detected` : 'No sequence entered'}
            </span>
            <button
              type="button"
              onClick={onNext}
              disabled={!canProceed}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                canProceed
                  ? 'text-white shadow-sm hover:shadow-md cursor-pointer'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
              style={canProceed ? {backgroundColor: '#00244F'} : {}}
            >
              Submit Sequence
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-slate-400">
        This tool is intended for internal use by CEPI informatics partners only.
      </p>
    </div>
  )
}
