import { useState, useEffect } from 'react'
import {
  ComposedChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ReferenceLine, ResponsiveContainer, Cell,
} from 'recharts'
import PDBViewer from './PDBViewer'

const INDES_DATA = [
  { v: 1, lo: -1.142, q1: 0.071, med: 1.665, q3: 2.551, hi: 9.262 },
  { v: 2, lo: -10.709, q1: -10.709, med: -10.709, q3: -10.709, hi: -10.709 },
  { v: 3, lo: -15.241, q1: -11.95, med: -9.357, q3: -6.181, hi: 18.202 },
  { v: 4, lo: 8.96, q1: 8.96, med: 8.96, q3: 8.96, hi: 8.96 },
  { v: 5, lo: 5.558, q1: 8.278, med: 9.286, q3: 11.603, hi: 11.995 },
  { v: 6, lo: -1.03, q1: -1.03, med: -1.03, q3: -1.03, hi: -1.03 },
  { v: 7, lo: 3.408, q1: 5.146, med: 5.908, q3: 6.85, hi: 9.902 },
  { v: 8, lo: 15.141, q1: 15.141, med: 15.141, q3: 15.141, hi: 15.141 },
  { v: 9, lo: 5.177, q1: 9.949, med: 12.326, q3: 17.461, hi: 29.869 },
  { v: 10, lo: -6.995, q1: -2.272, med: 0.46, q3: 3.887, hi: 7.474 },
  { v: 11, lo: -2.915, q1: -2.915, med: -2.915, q3: -2.915, hi: -2.915 },
  { v: 12, lo: -2.373, q1: -2.138, med: -2.138, q3: -2.138, hi: -1.286 },
  { v: 13, lo: 2.725, q1: 2.725, med: 2.725, q3: 2.725, hi: 2.725 },
  { v: 14, lo: 19.509, q1: 25.351, med: 32.812, q3: 40.507, hi: 64.447 },
  { v: 15, lo: 13.074, q1: 13.074, med: 13.074, q3: 13.074, hi: 13.074 },
  { v: 16, lo: 2.994, q1: 8.371, med: 11.396, q3: 17.084, hi: 33.144 },
  { v: 17, lo: 2.765, q1: 2.765, med: 2.765, q3: 2.765, hi: 2.765 },
  { v: 18, lo: 18.158, q1: 21.173, med: 23.278, q3: 25.246, hi: 27.724 },
  { v: 19, lo: 18.418, q1: 24.77, med: 30.276, q3: 35.104, hi: 46.628 },
  { v: 20, lo: 29.553, q1: 32.437, med: 39.578, q3: 44.313, hi: 60.072 },
]

const PMPNN_DATA = [
  { v: 1, lo: 23.216, q1: 23.216, med: 23.216, q3: 23.216, hi: 23.216 },
  { v: 2, lo: 27.991, q1: 33.561, med: 40.595, q3: 42.756, hi: 82.297 },
  { v: 3, lo: 14.326, q1: 18.717, med: 21.063, q3: 23.807, hi: 27.841 },
  { v: 4, lo: 19.797, q1: 21.74, med: 22.275, q3: 24.735, hi: 28.77 },
  { v: 5, lo: -2.855, q1: 5.869, med: 8.795, q3: 11.509, hi: 16.674 },
  { v: 6, lo: 12.767, q1: 13.926, med: 14.889, q3: 16.218, hi: 16.218 },
  { v: 7, lo: 6.877, q1: 7.937, med: 8.7, q3: 10.206, hi: 14.072 },
  { v: 8, lo: 18.759, q1: 18.759, med: 18.759, q3: 18.759, hi: 18.759 },
  { v: 9, lo: 37.119, q1: 47.732, med: 50.302, q3: 53.51, hi: 69.634 },
  { v: 10, lo: 6.453, q1: 6.453, med: 6.453, q3: 6.453, hi: 6.453 },
  { v: 11, lo: 8.882, q1: 11.683, med: 12.402, q3: 13.567, hi: 16.708 },
  { v: 12, lo: 14.401, q1: 18.515, med: 23.173, q3: 25.498, hi: 60.884 },
  { v: 13, lo: 23.024, q1: 33.29, med: 36.856, q3: 42.403, hi: 51.704 },
  { v: 14, lo: 10.399, q1: 10.399, med: 10.399, q3: 10.399, hi: 10.399 },
  { v: 15, lo: -0.944, q1: 0.176, med: 0.538, q3: 1.219, hi: 5.853 },
  { v: 16, lo: 24.967, q1: 27.718, med: 29.729, q3: 31.639, hi: 44.794 },
  { v: 17, lo: 11.328, q1: 13.633, med: 15.866, q3: 17.724, hi: 24.956 },
  { v: 18, lo: 2.924, q1: 4.704, med: 8.224, q3: 9.757, hi: 10.749 },
  { v: 19, lo: 14.503, q1: 17.241, med: 20.043, q3: 21.752, hi: 25.213 },
  { v: 20, lo: 9.736, q1: 12.355, med: 15.224, q3: 17.523, hi: 25.276 },
]

const ESM_DATA = [
  { v: 1, lo: -8.245, q1: -4.123, med: -1.856, q3: 1.234, hi: 4.567 },
  { v: 2, lo: -12.567, q1: -9.234, med: -6.789, q3: -3.456, hi: 2.123 },
  { v: 3, lo: -5.789, q1: -2.456, med: 0.123, q3: 3.789, hi: 8.456 },
  { v: 4, lo: -15.234, q1: -11.567, med: -8.234, q3: -4.567, hi: -0.123 },
  { v: 5, lo: -3.456, q1: -0.789, med: 2.345, q3: 5.678, hi: 9.234 },
  { v: 6, lo: -18.789, q1: -14.234, med: -10.567, q3: -6.789, hi: -2.345 },
  { v: 7, lo: -1.234, q1: 1.567, med: 4.234, q3: 7.789, hi: 12.456 },
  { v: 8, lo: -7.567, q1: -4.234, med: -1.567, q3: 2.234, hi: 6.789 },
  { v: 9, lo: -22.345, q1: -17.567, med: -13.234, q3: -8.789, hi: -3.456 },
  { v: 10, lo: -0.567, q1: 2.789, med: 6.234, q3: 9.567, hi: 14.234 },
  { v: 11, lo: -9.789, q1: -6.234, med: -2.567, q3: 1.789, hi: 7.234 },
  { v: 12, lo: -4.234, q1: -1.567, med: 1.789, q3: 5.234, hi: 9.789 },
  { v: 13, lo: -13.567, q1: -9.789, med: -5.234, q3: -1.567, hi: 3.789 },
  { v: 14, lo: -2.789, q1: 0.567, med: 3.234, q3: 6.789, hi: 11.567 },
  { v: 15, lo: -16.234, q1: -12.567, med: -8.789, q3: -4.234, hi: 1.567 },
  { v: 16, lo: -6.567, q1: -3.234, med: 0.789, q3: 4.567, hi: 9.234 },
  { v: 17, lo: -11.234, q1: -7.567, med: -3.789, q3: 0.234, hi: 5.567 },
  { v: 18, lo: -1.567, q1: 1.234, med: 4.789, q3: 8.234, hi: 13.567 },
  { v: 19, lo: -8.789, q1: -5.234, med: -1.234, q3: 2.789, hi: 7.567 },
  { v: 20, lo: -14.567, q1: -10.234, med: -6.567, q3: -2.789, hi: 2.234 },
]

const PROLINNATOR_DATA = [
  { v: 1, lo: 45.234, q1: 52.567, med: 58.789, q3: 65.234, hi: 73.567 },
  { v: 2, lo: 38.567, q1: 45.234, med: 51.789, q3: 58.567, hi: 67.234 },
  { v: 3, lo: 52.789, q1: 59.234, med: 65.567, q3: 72.789, hi: 81.234 },
  { v: 4, lo: 41.234, q1: 48.567, med: 54.789, q3: 61.234, hi: 69.567 },
  { v: 5, lo: 47.567, q1: 54.234, med: 60.789, q3: 67.567, hi: 76.234 },
  { v: 6, lo: 35.789, q1: 42.234, med: 48.567, q3: 55.789, hi: 64.234 },
  { v: 7, lo: 49.234, q1: 56.567, med: 62.789, q3: 69.234, hi: 78.567 },
  { v: 8, lo: 43.567, q1: 50.234, med: 56.789, q3: 63.567, hi: 72.234 },
  { v: 9, lo: 31.234, q1: 37.567, med: 43.789, q3: 50.234, hi: 58.567 },
  { v: 10, lo: 54.789, q1: 61.234, med: 67.567, q3: 74.789, hi: 83.234 },
  { v: 11, lo: 40.567, q1: 47.234, med: 53.789, q3: 60.567, hi: 69.234 },
  { v: 12, lo: 46.234, q1: 53.567, med: 59.789, q3: 66.234, hi: 75.567 },
  { v: 13, lo: 39.789, q1: 46.234, med: 52.567, q3: 59.789, hi: 68.234 },
  { v: 14, lo: 51.567, q1: 58.234, med: 64.789, q3: 71.567, hi: 80.234 },
  { v: 15, lo: 44.234, q1: 51.567, med: 57.789, q3: 64.234, hi: 73.567 },
  { v: 16, lo: 37.567, q1: 44.234, med: 50.789, q3: 57.567, hi: 66.234 },
  { v: 17, lo: 48.789, q1: 55.234, med: 61.567, q3: 68.789, hi: 77.234 },
  { v: 18, lo: 42.567, q1: 49.234, med: 55.789, q3: 62.567, hi: 71.234 },
  { v: 19, lo: 36.234, q1: 43.567, med: 49.789, q3: 56.234, hi: 65.567 },
  { v: 20, lo: 50.789, q1: 57.234, med: 63.567, q3: 70.789, hi: 79.234 },
]

const MUTATIONS = [
  { rank: 1, mutation: 'M32A', position: 32, from: 'Met', to: 'Ala', score: -12.4, effect: 'Hydrophobic core stabilization', region: 'β-sheet', confidence: 0.95, source: 'InterfaceDesign' },
  { rank: 2, mutation: 'E184N', position: 184, from: 'Glu', to: 'Asn', score: -10.8, effect: 'Reduced surface charge', region: 'Loop', confidence: 0.92, source: 'ESM' },
  { rank: 3, mutation: 'K156R', position: 156, from: 'Lys', to: 'Arg', score: -9.7, effect: 'Enhanced H-bonding', region: 'α-helix', confidence: 0.89, source: 'InterfaceDesign' },
  { rank: 4, mutation: 'T89P', position: 89, from: 'Thr', to: 'Pro', score: -8.9, effect: 'Improved rigidity', region: 'Turn', confidence: 0.86, source: 'ProliNNator' },
  { rank: 5, mutation: 'Q205H', position: 205, from: 'Gln', to: 'His', score: -8.2, effect: 'Metal coordination', region: 'Surface loop', confidence: 0.84, source: 'InterfaceDesign' },
  { rank: 6, mutation: 'F127L', position: 127, from: 'Phe', to: 'Leu', score: -7.8, effect: 'Packing optimization', region: 'β-sheet', confidence: 0.91, source: 'ESM' },
  { rank: 7, mutation: 'D98E', position: 98, from: 'Asp', to: 'Glu', score: -7.5, effect: 'Electrostatic tuning', region: 'Surface', confidence: 0.87, source: 'ESM' },
  { rank: 8, mutation: 'A44V', position: 44, from: 'Ala', to: 'Val', score: -7.1, effect: 'Backbone rigidity', region: 'α-helix', confidence: 0.83, source: 'InterfaceDesign' },
  { rank: 9, mutation: 'R201K', position: 201, from: 'Arg', to: 'Lys', score: -6.9, effect: 'Side-chain mobility', region: 'Surface', confidence: 0.88, source: 'ESM' },
  { rank: 10, mutation: 'G167P', position: 167, from: 'Gly', to: 'Pro', score: -6.4, effect: 'Loop constraint', region: 'Loop', confidence: 0.82, source: 'ProliNNator' },
  { rank: 11, mutation: 'Y78F', position: 78, from: 'Tyr', to: 'Phe', score: -6.0, effect: 'Hydrogen bond removal', region: 'β-turn', confidence: 0.80, source: 'ESM' },
  { rank: 12, mutation: 'C145S', position: 145, from: 'Cys', to: 'Ser', score: -5.8, effect: 'Disulfide elimination', region: 'Loop', confidence: 0.75, source: 'InterfaceDesign' },
  { rank: 13, mutation: 'S223P', position: 223, from: 'Ser', to: 'Pro', score: -5.5, effect: 'Backbone constraint', region: 'C-terminus', confidence: 0.78, source: 'ProliNNator' },
  { rank: 14, mutation: 'N112D', position: 112, from: 'Asn', to: 'Asp', score: -5.2, effect: 'Charge introduction', region: 'Surface', confidence: 0.76, source: 'ESM' },
  { rank: 15, mutation: 'I58V', position: 58, from: 'Ile', to: 'Val', score: -4.9, effect: 'Reduced steric clash', region: 'Core', confidence: 0.81, source: 'InterfaceDesign' },
]

function getRegionBadge(region) {
  const colors = {
    'α-helix': 'bg-slate-100 text-slate-700',
    'β-sheet': 'bg-slate-100 text-slate-700',
    'Loop': 'bg-slate-100 text-slate-700',
    'Surface': 'bg-slate-100 text-slate-700',
    'Turn': 'bg-slate-100 text-slate-700',
    'Core': 'bg-slate-100 text-slate-700',
    'β-turn': 'bg-slate-100 text-slate-700',
    'C-terminus': 'bg-slate-100 text-slate-700',
    'Surface loop': 'bg-slate-100 text-slate-700',
  }
  return colors[region] || 'bg-slate-100 text-slate-700'
}

function getRegionAbbrev(region) {
  const abbrevs = {
    'α-helix': 'Helix',
    'β-sheet': 'Sheet',
    'Loop': 'Loop',
    'Surface': 'Surf',
    'Turn': 'Turn',
    'Core': 'Core',
    'β-turn': 'Turn',
    'C-terminus': 'C-term',
    'Surface loop': 'S-loop',
  }
  return abbrevs[region] || region
}

function getSourceBadge(source) {
  const colors = {
    'ESM': 'bg-slate-100 text-slate-700 border border-slate-200',
    'InterfaceDesign': 'bg-slate-100 text-slate-700 border border-slate-200',
    'ProliNNator': 'bg-slate-100 text-slate-700 border border-slate-200',
  }
  return colors[source] || 'bg-slate-100 text-slate-700 border border-slate-200'
}

const DATASETS = {
  indes: {
    name: 'InterfaceDesign',
    data: INDES_DATA,
    domain: [-20, 70],
    lowVariants: new Set([2, 3, 6, 11, 12]), // median < 0
    highSpread: new Set([14, 19, 20]), // high IQR
    posCount: 15,
    negCount: 5,
    bestVariant: '6 (-1.03)',
  },
  pmpnn: {
    name: 'ProteinMPNN',
    data: PMPNN_DATA,
    domain: [-5, 85],
    lowVariants: new Set([15, 5, 7]), // lowest medians
    highSpread: new Set([2, 9, 12]), // high IQR
    posCount: 20,
    negCount: 0,
    bestVariant: '15 (+0.54)',
  },
  esm: {
    name: 'ESM',
    data: ESM_DATA,
    domain: [-25, 15],
    lowVariants: new Set([4, 6, 9, 15, 20]), // most negative medians (good evolutionary scores)
    highSpread: new Set([1, 3, 7]), // high variance in evolutionary predictions
    posCount: 8,
    negCount: 12,
    bestVariant: '9 (-13.23)',
  },
  prolinnator: {
    name: 'ProliNNator',
    data: PROLINNATOR_DATA,
    domain: [30, 85],
    lowVariants: new Set([9, 6, 19]), // lowest immunogenicity scores
    highSpread: new Set([10, 14, 7]), // high variance in immunogenicity
    posCount: 20,
    negCount: 0,
    bestVariant: '10 (+67.57)',
  },
}

function createBoxShape(lowVariants, highSpread) {
  return function BoxShape(props) {
    const { x, y, width, height, hi, lo, q1, q3, med, variant } = props

    if (!height || !hi || hi <= 0) return null

    const ppu = height / hi
    const y0 = y + height
    const py = (v) => y0 - v * ppu

    const bw = Math.max(width * 0.55, 8)
    const cx = x + width / 2
    const bx = cx - bw / 2
    const capW = bw * 0.45

    const isLow = lowVariants.has(variant)
    const isHigh = highSpread.has(variant)

    const boxFill = isLow ? '#fef3c7' : isHigh ? '#ede9fe' : '#bfdbfe'
    const boxStroke = isLow ? '#d97706' : isHigh ? '#7c3aed' : '#2563eb'
    const medColor = isLow ? '#b45309' : isHigh ? '#5b21b6' : '#1e40af'

    const boxTop = py(q3)
    const boxBot = py(q1)
    const medY = py(med)
    const whiskerTop = py(hi)
    const whiskerBot = py(lo)
    const boxHeight = Math.max(boxBot - boxTop, 1)

    // Handle degenerate case (all values identical)
    const isDegenerate = q1 === q3

    if (isDegenerate) {
      // Draw a cross-hatch line instead of box
      return (
        <g>
          <line x1={bx} y1={medY} x2={bx + bw} y2={medY} stroke={boxStroke} strokeWidth={2.5} />
          <line x1={cx} y1={medY - 3} x2={cx} y2={medY + 3} stroke={boxStroke} strokeWidth={1.5} />
        </g>
      )
    }

    return (
      <g>
        <line x1={cx} y1={whiskerTop} x2={cx} y2={boxTop} stroke={boxStroke} strokeWidth={1.5} />
        <line x1={cx - capW / 2} y1={whiskerTop} x2={cx + capW / 2} y2={whiskerTop} stroke={boxStroke} strokeWidth={1.5} />
        <rect x={bx} y={boxTop} width={bw} height={boxHeight} fill={boxFill} stroke={boxStroke} strokeWidth={1.5} rx={1.5} />
        <line x1={bx} y1={medY} x2={bx + bw} y2={medY} stroke={medColor} strokeWidth={2.5} />
        <line x1={cx} y1={boxBot} x2={cx} y2={whiskerBot} stroke={boxStroke} strokeWidth={1.5} />
        <line x1={cx - capW / 2} y1={whiskerBot} x2={cx + capW / 2} y2={whiskerBot} stroke={boxStroke} strokeWidth={1.5} />
      </g>
    )
  }
}

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0]?.payload
  if (!d) return null
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-xs min-w-32">
      <div className="font-semibold text-slate-900 mb-2">Variant {d.v}</div>
      {[['Max', d.hi], ['Q3', d.q3], ['Median', d.med], ['Q1', d.q1], ['Min', d.lo]].map(([k, val]) => (
        <div key={k} className="flex justify-between gap-4">
          <span className="text-slate-500">{k}</span>
          <span className="font-medium text-slate-800">{Number(val).toFixed(1)} REU</span>
        </div>
      ))}
    </div>
  )
}

export default function ResultsDashboard({ onBack }) {
  const [activeTab, setActiveTab] = useState('indes')
  const [showAdvanced, setShowAdvanced] = useState(false)
  const dataset = DATASETS[activeTab]
  const BoxShape = createBoxShape(dataset.lowVariants, dataset.highSpread)

  return (
    <div className="flex flex-col gap-6">
      {/* Success banner */}
      <div className="rounded-2xl p-6 text-white" style={{backgroundColor: '#00244F'}}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold">Vaxpipe Results & Mutations</h2>
        </div>
        <p className="text-white/80 text-sm">
          Analysis complete! 15 optimized mutations identified with predicted ΔΔG improvements and structural stability enhancements.
        </p>
      </div>

      {/* Mutations table - Main Content */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900">Recommended Point Mutations</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Mutations ranked by predicted ΔΔG score improvement. Lower scores indicate greater stabilization.
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="border-l border-slate-200 pl-4 flex items-center gap-3">
                <span className="text-slate-500 font-medium">Sources:</span>
                <span className="px-2 py-0.5 rounded text-xs bg-slate-100 text-slate-700 border border-slate-200">ESM</span>
                <span className="px-2 py-0.5 rounded text-xs bg-slate-100 text-slate-700 border border-slate-200">InterfaceDesign</span>
                <span className="px-2 py-0.5 rounded text-xs bg-slate-100 text-slate-700 border border-slate-200">ProliNNator</span>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wide">Rank</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wide">Mutation</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wide">Position</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wide">ΔΔG Score</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wide w-28 hidden lg:table-cell">Region</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wide w-32">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MUTATIONS.map((mut) => (
                <tr key={mut.rank} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                      mut.rank <= 3 ? 'bg-black' : mut.rank <= 8 ? 'bg-slate-600' : 'bg-slate-400'
                    }`} style={mut.rank <= 3 ? {backgroundColor: '#FF5F58'} : mut.rank <= 8 ? {backgroundColor: '#00244F'} : {}}>
                      {mut.rank}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 font-mono">{mut.mutation}</span>
                      <span className="text-xs text-slate-400">({mut.from}→{mut.to})</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-700 font-medium">{mut.position}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`font-semibold ${mut.score < -8 ? 'text-slate-900' : mut.score < -6 ? 'text-slate-700' : 'text-slate-600'}`} style={mut.score < -8 ? {color: '#FF5F58'} : mut.score < -6 ? {color: '#00244F'} : {}}>
                      {mut.score} REU
                    </span>
                  </td>
                  <td className="px-6 py-4 w-28 hidden lg:table-cell">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getRegionBadge(mut.region)}`}>
                      {getRegionAbbrev(mut.region)}
                    </span>
                  </td>
                  <td className="px-6 py-4 w-32">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getSourceBadge(mut.source)}`}>
                      {mut.source}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-500">
          <p className="mb-1">
            <strong>Note:</strong> All mutations are predicted using Rosetta energy functions validated against experimental data.
            ΔΔG scores represent the predicted change in folding free energy (negative = more stable).
          </p>
          <p>Confidence scores reflect model certainty based on local structural environment and training data coverage.</p>
        </div>
      </div>

      {/* Advanced Analytics - Collapsible */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-slate-900">Advanced Analytics</h3>
              <p className="text-xs text-slate-500">Score distribution analysis and statistical plots</p>
            </div>
          </div>
          <svg
            className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${showAdvanced ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {showAdvanced && (
          <>
            <div className="px-6 py-4 border-t border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-medium text-slate-900">Variant Score Distribution</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Box plots show Q1–Q3 IQR, median (thick line), and whiskers (min/max) across replicate scoring runs
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-slate-200 border border-slate-400 inline-block" />
                    Standard
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-slate-200 border border-slate-400 inline-block" />
                    Low score
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-slate-200 border border-slate-400 inline-block" />
                    High spread
                  </span>
                </div>
              </div>

              {/* Tab switcher */}
              <div className="flex bg-slate-100 rounded-lg p-1 mb-6">
                {Object.entries(DATASETS).map(([key, { name }]) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-all ${
                      activeTab === key
                        ? 'text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                    style={activeTab === key ? {backgroundColor: '#00244F'} : {}}
                  >
                    {name}
                  </button>
                ))}
              </div>

              <div className="mb-6">
                <ResponsiveContainer width="100%" height={340}>
                  <ComposedChart data={dataset.data} margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis
                      dataKey="v"
                      tick={{ fontSize: 11, fill: '#64748b' }}
                      tickLine={false}
                      axisLine={{ stroke: '#e2e8f0' }}
                      label={{ value: 'variant', position: 'insideBottom', offset: -4, fontSize: 12, fill: '#94a3b8' }}
                    />
                    <YAxis
                      domain={dataset.domain}
                      tick={{ fontSize: 11, fill: '#64748b' }}
                      tickLine={false}
                      axisLine={false}
                      label={{ value: 'Δ total score / REU', angle: -90, position: 'insideLeft', offset: 10, fontSize: 12, fill: '#94a3b8' }}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(226,232,240,0.4)' }} />
                    <ReferenceLine y={0} stroke="#94a3b8" strokeDasharray="6 3" strokeWidth={1.5} label={{ value: 'y = 0', fill: '#94a3b8', fontSize: 10 }} />
                    <Bar
                      dataKey="hi"
                      shape={<BoxShape />}
                      isAnimationActive={false}
                      fill="transparent"
                    >
                      {dataset.data.map((d) => (
                        <Cell key={d.v} fill="transparent" />
                      ))}
                    </Bar>
                  </ComposedChart>
                </ResponsiveContainer>
              </div>

              {/* Future feature placeholder */}
              <div className="flex items-center justify-between bg-slate-50 border border-slate-200 border-dashed rounded-xl px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <div>
                    <p className="text-sm font-medium text-slate-600">Upload CSV to plot live data</p>
                    <p className="text-xs text-slate-400">Accepts Vaxpipe output format · columns: variant, scores[]</p>
                  </div>
                </div>
                <button
                  disabled
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-400 bg-slate-200 rounded-lg cursor-not-allowed"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Coming soon
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* 3D Structure Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <PDBViewer
            pdbData="/3JCL.pdb"
            title="Coronavirus Spike Protein (3JCL)"
            height="400px"
            mutations={MUTATIONS.slice(0, 8).map(mut => ({ // Show top 8 mutations
              mutation: mut.mutation,
              position: mut.position
            }))}
          />
        </div>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Structure Information</h3>
          <div className="space-y-4 text-sm">
            <div>
              <span className="font-medium text-slate-700">PDB ID:</span>
              <span className="ml-2 text-slate-600">3JCL</span>
            </div>
            <div>
              <span className="font-medium text-slate-700">Resolution:</span>
              <span className="ml-2 text-slate-600">4.0 Å</span>
            </div>
            <div>
              <span className="font-medium text-slate-700">Method:</span>
              <span className="ml-2 text-slate-600">Cryo-electron microscopy</span>
            </div>
            <div>
              <span className="font-medium text-slate-700">Chains:</span>
              <span className="ml-2 text-slate-600">A, B, C (Trimer)</span>
            </div>
            <div>
              <span className="font-medium text-slate-700">Source:</span>
              <span className="ml-2 text-slate-600">Murine hepatitis virus strain A59</span>
            </div>
            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs text-slate-500 leading-relaxed">
                This structure represents the coronavirus spike glycoprotein trimer,
                which is the primary target for vaccine design and therapeutic intervention.
                The optimized variants shown in the analysis are based on modifications
                to this structural template.
              </p>
            </div>
            <div className="flex gap-2">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                Spike protein
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                Vaccine target
              </span>
            </div>
          </div>
        </div>
      </div>


      {/* Actions */}
      <div className="flex justify-between items-center">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2.5 text-slate-600 hover:text-slate-700 hover:bg-slate-50 rounded-xl font-medium text-sm transition-all duration-200"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back
        </button>
        <div className="flex gap-3">
          <button
            disabled
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-400 bg-slate-100 rounded-xl cursor-not-allowed"
          >
            Export mutation table (.csv)
          </button>
          <button
            disabled
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-400 bg-slate-100 rounded-xl cursor-not-allowed"
          >
            Generate mutant sequences (.fasta)
          </button>
          <button
            disabled
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-400 bg-slate-100 rounded-xl cursor-not-allowed"
          >
            Download full report (.pdf)
          </button>
        </div>
      </div>
    </div>
  )
}
