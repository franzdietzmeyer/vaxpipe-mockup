import { useEffect, useRef, useState } from 'react'

export default function PDBViewer({ pdbData, title = "Protein Structure", height = "400px", mutations = [] }) {
  const containerRef = useRef(null)
  const [viewer, setViewer] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [currentStyle, setCurrentStyle] = useState('mutations')

  useEffect(() => {
    let cleanup = false

    const initViewer = async () => {
      try {
        // Check if 3Dmol is already loaded
        if (window.$3Dmol) {
          createViewer()
          return
        }

        // Load 3Dmol script
        const script = document.createElement('script')
        script.src = 'https://3Dmol.org/build/3Dmol-min.js'
        script.onload = () => {
          if (!cleanup) {
            // Wait a bit for the library to be ready
            setTimeout(() => {
              if (!cleanup) createViewer()
            }, 200)
          }
        }
        script.onerror = () => {
          if (!cleanup) {
            setError('Failed to load 3Dmol.js')
            setIsLoading(false)
          }
        }
        document.head.appendChild(script)
      } catch (err) {
        if (!cleanup) {
          setError('Initialization error')
          setIsLoading(false)
        }
      }
    }

    const createViewer = () => {
      if (!containerRef.current || !window.$3Dmol || cleanup) return

      try {
        const config = {
          backgroundColor: '#f8fafc',
          antialias: true
        }

        const newViewer = window.$3Dmol.createViewer(containerRef.current, config)
        if (newViewer && !cleanup) {
          setViewer(newViewer)
          setError(null)
        }
      } catch (err) {
        if (!cleanup) {
          setError('Failed to create viewer')
          setIsLoading(false)
        }
      }
    }

    initViewer()

    return () => {
      cleanup = true
      if (viewer) {
        try {
          viewer.clear()
        } catch (e) {
          // Ignore cleanup errors
        }
      }
    }
  }, [])

  useEffect(() => {
    if (viewer && pdbData && !error) {
      loadStructure()
    }
  }, [viewer, pdbData])

  const loadStructure = async () => {
    if (!viewer || !pdbData) return

    try {
      setIsLoading(true)
      setError(null)

      // Clear existing models
      viewer.clear()

      let pdbText = ''
      if (pdbData.startsWith('HEADER') || pdbData.startsWith('ATOM')) {
        pdbText = pdbData
      } else {
        const response = await fetch(pdbData)
        if (!response.ok) {
          throw new Error(`Failed to fetch PDB file: ${response.status}`)
        }
        pdbText = await response.text()
      }

      if (!pdbText.trim()) {
        throw new Error('Empty PDB data')
      }

      // Add model
      const model = viewer.addModel(pdbText, 'pdb')
      if (!model) {
        throw new Error('Failed to parse PDB data')
      }

      // Apply default style - gray ribbon with mutations
      applyStyleWithMutations()

      // Zoom to fit and render
      viewer.zoomTo()
      viewer.render(() => {
        setIsLoading(false)
      })

    } catch (err) {
      console.error('PDB loading error:', err)
      setError(err.message)
      setIsLoading(false)
    }
  }

  const applyStyleWithMutations = () => {
    if (!viewer || !window.$3Dmol) return

    try {
      viewer.setStyle({}, {})

      // Apply gray ribbon style to the entire protein
      viewer.setStyle({}, {
        cartoon: {
          color: '#9ca3af' // gray-400
        }
      })

      // Add mutation spheres if mutations are provided
      if (mutations && mutations.length > 0) {
        mutations.forEach(mutation => {
          if (mutation.position) {
            // Create sphere at mutation position
            viewer.setStyle({resi: mutation.position}, {
              cartoon: {
                color: '#9ca3af' // Keep ribbon gray
              },
              sphere: {
                color: '#FF5F58', // CEPI red
                radius: 1.2
              }
            })

            // Add label for the mutation
            viewer.addLabel(mutation.mutation, {
              position: {resi: mutation.position},
              backgroundColor: '#FF5F58',
              fontColor: 'white',
              fontSize: 10,
              showBackground: true,
              backgroundOpacity: 0.8
            })
          }
        })
      }

      viewer.render()
      setCurrentStyle('mutations')
    } catch (err) {
      console.error('Style error:', err)
    }
  }

  const applyStyle = (styleType) => {
    if (!viewer || !window.$3Dmol) return

    try {
      viewer.setStyle({}, {})
      viewer.removeAllLabels() // Clear existing labels

      switch (styleType) {
        case 'mutations':
          applyStyleWithMutations()
          return
        case 'cartoon':
          viewer.setStyle({}, {
            cartoon: {
              color: 'spectrum'
            }
          })
          break
        case 'surface':
          viewer.addSurface(window.$3Dmol.VDW, {
            opacity: 0.8,
            color: 'white'
          }, {})
          break
        case 'stick':
          viewer.setStyle({}, {
            stick: {
              radius: 0.15
            }
          })
          break
        case 'sphere':
          viewer.setStyle({}, {
            sphere: {
              scale: 0.25
            }
          })
          break
      }

      viewer.render()
      setCurrentStyle(styleType)
    } catch (err) {
      console.error('Style error:', err)
    }
  }

  const resetView = () => {
    if (viewer) {
      viewer.zoomTo()
      viewer.render()
    }
  }

  const handleRetry = () => {
    setError(null)
    setIsLoading(true)
    if (viewer && pdbData) {
      loadStructure()
    } else {
      // Force re-initialization
      window.location.reload()
    }
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-slate-900">{title}</h3>
            <p className="text-xs text-slate-500">Interactive 3D molecular viewer</p>
          </div>
          {!error && !isLoading && (
            <div className="flex gap-2">
              <select
                value={currentStyle}
                onChange={(e) => applyStyle(e.target.value)}
                className="text-xs border border-slate-200 rounded px-2 py-1 bg-white focus:ring-2 focus:border-blue-500 focus:border-blue-500"
                style={{'--tw-ring-color': '#00244F'}}
              >
                <option value="mutations">Mutations</option>
                <option value="cartoon">Cartoon</option>
                <option value="surface">Surface</option>
                <option value="stick">Stick</option>
                <option value="sphere">Sphere</option>
              </select>
              <button
                onClick={resetView}
                className="text-xs px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded transition-colors"
              >
                Reset
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Viewer */}
      <div className="relative" style={{ height }}>
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-50 z-10">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{borderColor: '#00244F', borderTopColor: 'transparent'}}></div>
              <span className="text-sm text-slate-600">Loading protein structure...</span>
            </div>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-red-50 z-10">
            <div className="text-center p-6">
              <svg className="w-12 h-12 text-red-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <h4 className="text-lg font-semibold text-red-800 mb-2">Viewer Error</h4>
              <p className="text-sm text-red-600 mb-4 max-w-md">{error}</p>
              <button
                onClick={handleRetry}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        <div
          ref={containerRef}
          style={{ width: "100%", height: "100%" }}
          className={`${isLoading || error ? 'invisible' : 'visible'}`}
        />
      </div>

      {/* Controls */}
      {!error && !isLoading && (
        <div className="px-4 py-2 bg-slate-50 border-t border-slate-100">
          <p className="text-xs text-slate-500">
            <span className="font-medium">Mouse:</span> Left-drag to rotate • Scroll to zoom • Right-drag to pan
          </p>
        </div>
      )}
    </div>
  )
}