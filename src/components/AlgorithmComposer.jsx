import { useState, useCallback, useEffect } from 'react'
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
} from 'reactflow'
import 'reactflow/dist/style.css'

import NodePalette from './NodePalette'
import OutputPanel from './OutputPanel'
import CustomNode from './CustomNode'
import WelcomeScreen from './WelcomeScreen'
import { AlgorithmEngine } from '../utils/algorithmEngine'
import { sampleFlows } from '../data/sampleFlows'
import { HelpCircle, Menu, X } from 'lucide-react'

const nodeTypes = {
  custom: CustomNode,
}

const initialNodes = []
const initialEdges = []

export default function AlgorithmComposer() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [isRunning, setIsRunning] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [outputData, setOutputData] = useState([])
  const [complexity, setComplexity] = useState('O(1)')
  const [weirdness, setWeirdness] = useState(0)
  const [showWelcome, setShowWelcome] = useState(true)
  const [showMobilePalette, setShowMobilePalette] = useState(false)
  const [showMobileOutput, setShowMobileOutput] = useState(false)

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const onDragOver = useCallback((event) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (event) => {
      event.preventDefault()

      const type = event.dataTransfer.getData('application/reactflow')
      if (typeof type === 'undefined' || !type) return

      const position = {
        x: event.clientX - 250, // Adjust for sidebar width
        y: event.clientY - 100, // Adjust for header height
      }

      const newNode = {
        id: `${type}-${Date.now()}`,
        type: 'custom',
        position,
        data: { 
          label: type,
          nodeType: type,
          config: getDefaultConfig(type)
        },
      }

      setNodes((nds) => nds.concat(newNode))
      updateMetrics([...nodes, newNode], edges)
      // Close mobile palette after dropping a node
      setShowMobilePalette(false)
    },
    [setNodes, nodes, edges]
  )

  const getDefaultConfig = (type) => {
    const configs = {
      input: { dataset: 'numbers' },
      filter: { expression: 'x => x > 0' },
      map: { expression: 'x => x * 2' },
      reduce: { expression: '(acc, x) => acc + x', initial: 0 },
      sort: { expression: '(a, b) => a - b' },
      sample: { count: 10 },
      window: { size: 5 },
      rng: { min: 0, max: 100, count: 10 },
      branch: { condition: 'x => x > 50' },
      output: { type: 'table' }
    }
    return configs[type] || {}
  }

  const updateMetrics = (currentNodes, currentEdges) => {
    if (currentNodes.length > 0) {
      const engine = new AlgorithmEngine(currentNodes, currentEdges)
      setComplexity(engine.getComplexityEstimate())
      setWeirdness(engine.getWeirdnessScore())
    }
  }

  const runAlgorithm = async () => {
    if (nodes.length === 0) return
    
    setIsRunning(true)
    setCurrentStep(0)
    
    const engine = new AlgorithmEngine(nodes, edges)
    
    try {
      const result = await engine.execute((node, _data, step) => {
        setCurrentStep(step + 1)
        // Highlight current node
        setNodes(nds => nds.map(n => ({
          ...n,
          data: { ...n.data, isActive: n.id === node.id }
        })))
        return new Promise(resolve => setTimeout(resolve, 100))
      })
      
      setOutputData(Array.isArray(result) ? result : [result])
    } catch (error) {
      console.error('Algorithm execution failed:', error)
    } finally {
      setIsRunning(false)
      // Clear active states
      setNodes(nds => nds.map(n => ({
        ...n,
        data: { ...n.data, isActive: false }
      })))
    }
  }

  const stepAlgorithm = () => {
    // TODO: Implement step-by-step execution
    setCurrentStep(prev => prev + 1)
  }

  const resetAlgorithm = () => {
    setIsRunning(false)
    setCurrentStep(0)
    setOutputData([])
    setNodes(nds => nds.map(n => ({
      ...n,
      data: { ...n.data, isActive: false }
    })))
  }

  const loadFlow = (loadedNodes, loadedEdges) => {
    setNodes(loadedNodes)
    setEdges(loadedEdges)
    updateMetrics(loadedNodes, loadedEdges)
    resetAlgorithm()
  }

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.ctrlKey || event.metaKey) {
        switch (event.key) {
          case 'Enter':
            event.preventDefault()
            if (!isRunning) runAlgorithm()
            break
          case 'r':
            event.preventDefault()
            resetAlgorithm()
            break
          case 's':
            event.preventDefault()
            // Focus on save input if save tab is active
            break
          default:
            break
        }
      } else {
        switch (event.key) {
          case ' ':
            event.preventDefault()
            if (!isRunning) runAlgorithm()
            else resetAlgorithm()
            break
          case 'Delete':
          case 'Backspace':
            // Delete selected nodes/edges
            setNodes(nds => nds.filter(n => !n.selected))
            setEdges(eds => eds.filter(e => !e.selected))
            break
          default:
            break
        }
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isRunning, runAlgorithm, resetAlgorithm, setNodes, setEdges])

  return (
    <>
      {showWelcome && (
        <WelcomeScreen onClose={() => setShowWelcome(false)} />
      )}
      
      <div className="flex h-full relative">
        {/* Mobile Menu Buttons */}
        <div className="absolute top-4 left-4 z-10 flex gap-2 md:hidden">
          <button
            onClick={() => setShowMobilePalette(!showMobilePalette)}
            className="p-2 bg-white rounded-lg shadow-lg border"
          >
            <Menu className="w-5 h-5" />
          </button>
          <button
            onClick={() => setShowWelcome(true)}
            className="p-2 bg-white rounded-lg shadow-lg border"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>

        <div className="absolute top-4 right-4 z-10 md:hidden">
          <button
            onClick={() => setShowMobileOutput(!showMobileOutput)}
            className="p-2 bg-white rounded-lg shadow-lg border"
          >
            {showMobileOutput ? <X className="w-5 h-5" /> : '📊'}
          </button>
        </div>

        {/* Desktop Node Palette */}
        <div className="hidden md:block">
          <NodePalette />
        </div>

        {/* Mobile Node Palette */}
        {showMobilePalette && (
          <div className="absolute left-0 top-0 z-20 h-full md:hidden">
            <div className="bg-white h-full shadow-xl">
              <div className="p-4 border-b flex justify-between items-center">
                <h2 className="font-semibold">Nodes</h2>
                <button
                  onClick={() => setShowMobilePalette(false)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <NodePalette />
            </div>
          </div>
        )}
        
        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            fitView
          >
            <Background />
            <Controls />
            <MiniMap className="hidden md:block" />
          </ReactFlow>

          {/* Empty State */}
          {nodes.length === 0 && !showMobilePalette && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center p-8 bg-white bg-opacity-90 rounded-xl shadow-lg max-w-md mx-4 pointer-events-auto">
                <div className="text-4xl mb-4">🔮</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Ready to build?</h3>
                <p className="text-gray-600 mb-4">
                  Drag nodes from the palette to start creating your algorithm
                </p>
                <div className="flex flex-col sm:flex-row gap-2 justify-center">
                  <button
                    onClick={() => setShowMobilePalette(true)}
                    className="md:hidden px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Open Palette
                  </button>
                  <button
                    onClick={() => setShowWelcome(true)}
                    className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    Show Tutorial
                  </button>
                  <button
                    onClick={() => {
                      const sampleFlow = Object.values(sampleFlows)[0]
                      loadFlow(sampleFlow.nodes, sampleFlow.edges)
                    }}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Try Sample
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Desktop Output Panel */}
        <div className="hidden md:block">
          <OutputPanel 
            outputData={outputData}
            isRunning={isRunning}
            onRun={runAlgorithm}
            onStep={stepAlgorithm}
            onReset={resetAlgorithm}
            nodes={nodes}
            edges={edges}
            complexity={complexity}
            weirdness={weirdness}
            onLoadFlow={loadFlow}
          />
        </div>

        {/* Mobile Output Panel */}
        {showMobileOutput && (
          <div className="absolute right-0 top-0 z-20 h-full w-80 md:hidden">
            <div className="bg-white h-full shadow-xl">
              <div className="p-4 border-b flex justify-between items-center">
                <h2 className="font-semibold">Output</h2>
                <button
                  onClick={() => setShowMobileOutput(false)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="h-full">
                <OutputPanel 
                  outputData={outputData}
                  isRunning={isRunning}
                  onRun={runAlgorithm}
                  onStep={stepAlgorithm}
                  onReset={resetAlgorithm}
                  nodes={nodes}
                  edges={edges}
                  complexity={complexity}
                  weirdness={weirdness}
                  onLoadFlow={loadFlow}
                  isMobile={true}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}