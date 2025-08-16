import { useState } from 'react'
import { Play, Pause, RotateCcw, StepForward, Download, Copy, Code, BarChart3, Table, Save } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { saveFlow, loadFlow, getFlows, exportFlow, importFlow } from '../utils/storage'
import { sampleFlows } from '../data/sampleFlows'

export default function OutputPanel({ outputData, isRunning, onRun, onStep, onReset, nodes, edges, complexity, weirdness, onLoadFlow, isMobile = false }) {
  const [activeTab, setActiveTab] = useState('output')
  const [outputType, setOutputType] = useState('table')
  const [flowName, setFlowName] = useState('')
  const [savedFlows, setSavedFlows] = useState(getFlows())

  const generateCode = () => {
    // Simple code generation based on nodes and edges
    let code = '// Generated Algorithm Pipeline\n\n'
    code += 'function runAlgorithm(inputData) {\n'
    code += '  let data = inputData;\n\n'
    
    // Sort nodes by their connections (simple topological sort)
    const sortedNodes = [...nodes].sort((a, b) => a.position.x - b.position.x)
    
    sortedNodes.forEach(node => {
      const { nodeType, config } = node.data
      
      switch (nodeType) {
        case 'filter':
          code += `  data = data.filter(${config.expression || 'x => true'});\n`
          break
        case 'map':
          code += `  data = data.map(${config.expression || 'x => x'});\n`
          break
        case 'reduce':
          code += `  data = data.reduce(${config.expression || '(acc, x) => acc + x'}, ${config.initial || 0});\n`
          break
        case 'sort':
          code += `  data = data.sort(${config.expression || '(a, b) => a - b'});\n`
          break
        case 'sample':
          code += `  data = data.sort(() => 0.5 - Math.random()).slice(0, ${config.count || 10});\n`
          break
        default:
          break
      }
    })
    
    code += '\n  return data;\n'
    code += '}'
    
    return code
  }

  const copyCode = () => {
    navigator.clipboard.writeText(generateCode())
  }

  const downloadCode = () => {
    const code = generateCode()
    const blob = new Blob([code], { type: 'text/javascript' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'algorithm.js'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleSaveFlow = () => {
    if (flowName.trim()) {
      saveFlow(flowName.trim(), nodes, edges)
      setSavedFlows(getFlows())
      setFlowName('')
    }
  }

  const handleLoadFlow = (name) => {
    const flow = loadFlow(name)
    if (flow && onLoadFlow) {
      onLoadFlow(flow.nodes, flow.edges)
    }
  }

  const handleExportFlow = () => {
    if (flowName.trim()) {
      exportFlow(flowName.trim(), nodes, edges)
    }
  }

  const handleImportFlow = (event) => {
    const file = event.target.files[0]
    if (file) {
      importFlow(file).then(flow => {
        if (onLoadFlow) {
          onLoadFlow(flow.nodes, flow.edges)
        }
      }).catch(error => {
        console.error('Failed to import flow:', error)
      })
    }
  }

  const renderOutput = () => {
    if (!outputData || outputData.length === 0) {
      return (
        <div className="flex items-center justify-center h-64 text-gray-500">
          No output data. Run the algorithm to see results.
        </div>
      )
    }

    if (outputType === 'table') {
      return (
        <div className="overflow-auto max-h-64">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Index</th>
                <th className="text-left p-2">Value</th>
              </tr>
            </thead>
            <tbody>
              {outputData.slice(0, 100).map((item, index) => (
                <tr key={index} className="border-b">
                  <td className="p-2">{index}</td>
                  <td className="p-2">{JSON.stringify(item)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }

    // Prepare data for charts
    const chartData = outputData.slice(0, 50).map((value, index) => ({
      index,
      value: typeof value === 'number' ? value : 0
    }))

    if (outputType === 'line') {
      return (
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="index" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#8884d8" />
          </LineChart>
        </ResponsiveContainer>
      )
    }

    if (outputType === 'bar') {
      return (
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="index" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      )
    }
  }

  return (
    <div className={`${isMobile ? 'w-full' : 'w-80'} bg-white ${!isMobile ? 'border-l border-gray-200' : ''} flex flex-col shadow-xl md:shadow-none ${isMobile ? 'h-full' : ''}`}>
      {/* Controls */}
      <div className="p-4 border-b border-gray-200">
        {!isMobile && <h2 className="text-lg font-semibold mb-3 text-gray-800">Controls</h2>}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <button
            onClick={isRunning ? onReset : onRun}
            disabled={nodes.length === 0}
            className="flex items-center justify-center gap-1 px-2 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span className="hidden sm:inline">{isRunning ? 'Stop' : 'Run'}</span>
          </button>
          <button
            onClick={onStep}
            disabled={nodes.length === 0}
            className="flex items-center justify-center gap-1 px-2 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            <StepForward className="w-4 h-4" />
            <span className="hidden sm:inline">Step</span>
          </button>
          <button
            onClick={onReset}
            disabled={nodes.length === 0}
            className="flex items-center justify-center gap-1 px-2 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
        
        {/* Complexity Indicators */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Complexity:</span>
            <span className="font-mono">{complexity}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Weirdness:</span>
            <span className="font-mono">{weirdness}%</span>
          </div>
          {isRunning && (
            <div className="flex justify-between text-sm">
              <span>Status:</span>
              <span className="font-mono text-green-600">Running...</span>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('output')}
          className={`flex-1 px-4 py-2 text-sm font-medium ${
            activeTab === 'output' ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-700' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <BarChart3 className="w-4 h-4 inline mr-2" />
          Output
        </button>
        <button
          onClick={() => setActiveTab('code')}
          className={`flex-1 px-4 py-2 text-sm font-medium ${
            activeTab === 'code' ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-700' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Code className="w-4 h-4 inline mr-2" />
          Code
        </button>
        <button
          onClick={() => setActiveTab('save')}
          className={`flex-1 px-4 py-2 text-sm font-medium ${
            activeTab === 'save' ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-700' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Save className="w-4 h-4 inline mr-2" />
          Save
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {activeTab === 'output' && (
          <div className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <button
                onClick={() => setOutputType('table')}
                className={`p-2 rounded ${outputType === 'table' ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                <Table className="w-4 h-4" />
              </button>
              <button
                onClick={() => setOutputType('line')}
                className={`p-2 rounded ${outputType === 'line' ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                <LineChart className="w-4 h-4" />
              </button>
              <button
                onClick={() => setOutputType('bar')}
                className={`p-2 rounded ${outputType === 'bar' ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                <BarChart3 className="w-4 h-4" />
              </button>
            </div>
            {renderOutput()}
          </div>
        )}
        
        {activeTab === 'code' && (
          <div className="p-4">
            <div className="flex gap-2 mb-4">
              <button
                onClick={copyCode}
                className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
              >
                <Copy className="w-4 h-4" />
                Copy
              </button>
              <button
                onClick={downloadCode}
                className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
            <pre className="text-xs bg-gray-50 p-3 rounded overflow-auto">
              <code>{generateCode()}</code>
            </pre>
          </div>
        )}
        
        {activeTab === 'save' && (
          <div className="p-4">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Flow Name</label>
                <input
                  type="text"
                  value={flowName}
                  onChange={(e) => setFlowName(e.target.value)}
                  placeholder="Enter flow name"
                  className="w-full p-2 border rounded"
                />
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={handleSaveFlow}
                  disabled={!flowName.trim()}
                  className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-4 h-4" />
                  Save
                </button>
                <button
                  onClick={handleExportFlow}
                  disabled={!flowName.trim()}
                  className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Import Flow</label>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportFlow}
                  className="w-full p-2 border rounded"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Sample Flows</label>
                <div className="space-y-2 mb-4">
                  {Object.keys(sampleFlows).map(name => (
                    <div key={name} className="flex items-center justify-between p-2 bg-blue-50 rounded">
                      <span className="text-sm font-medium text-blue-800">{name}</span>
                      <button
                        onClick={() => onLoadFlow && onLoadFlow(sampleFlows[name].nodes, sampleFlows[name].edges)}
                        className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                      >
                        Try It
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Your Saved Flows</label>
                <div className="space-y-2 max-h-32 overflow-auto">
                  {Object.keys(savedFlows).length === 0 ? (
                    <p className="text-sm text-gray-500 italic">No saved flows yet</p>
                  ) : (
                    Object.keys(savedFlows).map(name => (
                      <div key={name} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <span className="text-sm">{name}</span>
                        <button
                          onClick={() => handleLoadFlow(name)}
                          className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                        >
                          Load
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}