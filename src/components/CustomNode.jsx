import { useState } from 'react'
import { Handle, Position } from 'reactflow'
import { Settings, Play } from 'lucide-react'

export default function CustomNode({ data, selected }) {
  const [showConfig, setShowConfig] = useState(false)
  const [config, setConfig] = useState(data.config || {})

  const handleConfigChange = (key, value) => {
    setConfig(prev => ({ ...prev, [key]: value }))
    // Update the node data
    data.config = { ...config, [key]: value }
  }

  const getNodeColor = (nodeType) => {
    const colors = {
      input: 'bg-green-100 border-green-300',
      filter: 'bg-blue-100 border-blue-300',
      map: 'bg-purple-100 border-purple-300',
      reduce: 'bg-orange-100 border-orange-300',
      sort: 'bg-yellow-100 border-yellow-300',
      sample: 'bg-pink-100 border-pink-300',
      window: 'bg-indigo-100 border-indigo-300',
      rng: 'bg-red-100 border-red-300',
      branch: 'bg-teal-100 border-teal-300',
      output: 'bg-gray-100 border-gray-300',
    }
    return colors[nodeType] || 'bg-gray-100 border-gray-300'
  }

  const renderConfigUI = () => {
    const { nodeType } = data
    
    switch (nodeType) {
      case 'input':
        return (
          <select 
            value={config.dataset || 'numbers'}
            onChange={(e) => handleConfigChange('dataset', e.target.value)}
            className="w-full p-1 text-xs border rounded"
          >
            <option value="numbers">Numbers</option>
            <option value="timeseries">Time Series</option>
            <option value="text">Text</option>
            <option value="geo">Geo Points</option>
          </select>
        )
      
      case 'filter':
      case 'map':
        return (
          <input
            type="text"
            value={config.expression || ''}
            onChange={(e) => handleConfigChange('expression', e.target.value)}
            placeholder={nodeType === 'filter' ? 'x => x > 0' : 'x => x * 2'}
            className="w-full p-1 text-xs border rounded"
          />
        )
      
      case 'reduce':
        return (
          <div className="space-y-1">
            <input
              type="text"
              value={config.expression || ''}
              onChange={(e) => handleConfigChange('expression', e.target.value)}
              placeholder="(acc, x) => acc + x"
              className="w-full p-1 text-xs border rounded"
            />
            <input
              type="number"
              value={config.initial || 0}
              onChange={(e) => handleConfigChange('initial', Number(e.target.value))}
              placeholder="Initial value"
              className="w-full p-1 text-xs border rounded"
            />
          </div>
        )
      
      case 'sample':
        return (
          <input
            type="number"
            value={config.count || 10}
            onChange={(e) => handleConfigChange('count', Number(e.target.value))}
            placeholder="Sample count"
            className="w-full p-1 text-xs border rounded"
          />
        )
      
      case 'window':
        return (
          <input
            type="number"
            value={config.size || 5}
            onChange={(e) => handleConfigChange('size', Number(e.target.value))}
            placeholder="Window size"
            className="w-full p-1 text-xs border rounded"
          />
        )
      
      case 'rng':
        return (
          <div className="space-y-1">
            <input
              type="number"
              value={config.min || 0}
              onChange={(e) => handleConfigChange('min', Number(e.target.value))}
              placeholder="Min"
              className="w-full p-1 text-xs border rounded"
            />
            <input
              type="number"
              value={config.max || 100}
              onChange={(e) => handleConfigChange('max', Number(e.target.value))}
              placeholder="Max"
              className="w-full p-1 text-xs border rounded"
            />
            <input
              type="number"
              value={config.count || 10}
              onChange={(e) => handleConfigChange('count', Number(e.target.value))}
              placeholder="Count"
              className="w-full p-1 text-xs border rounded"
            />
          </div>
        )
      
      case 'branch':
        return (
          <input
            type="text"
            value={config.condition || ''}
            onChange={(e) => handleConfigChange('condition', e.target.value)}
            placeholder="x => x > 50"
            className="w-full p-1 text-xs border rounded"
          />
        )
      
      case 'output':
        return (
          <select 
            value={config.type || 'table'}
            onChange={(e) => handleConfigChange('type', e.target.value)}
            className="w-full p-1 text-xs border rounded"
          >
            <option value="table">Table</option>
            <option value="line">Line Chart</option>
            <option value="bar">Bar Chart</option>
          </select>
        )
      
      default:
        return null
    }
  }

  return (
    <div className={`px-3 py-2 shadow-lg rounded-lg border-2 min-w-32 ${getNodeColor(data.nodeType)} ${selected ? 'ring-2 ring-blue-400' : ''} ${data.isActive ? 'ring-2 ring-green-400 bg-green-50 animate-pulse' : ''}`}>
      {data.nodeType !== 'input' && (
        <Handle type="target" position={Position.Left} className="w-4 h-4 border-2 border-white" />
      )}
      
      <div className="flex items-center justify-between gap-2">
        <div className="font-bold text-sm capitalize">{data.label}</div>
        <button
          onClick={() => setShowConfig(!showConfig)}
          className="p-1 hover:bg-white hover:bg-opacity-50 rounded transition-colors"
          title="Configure node"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
      
      {showConfig && (
        <div className="mt-3 min-w-48 max-w-64">
          {renderConfigUI()}
        </div>
      )}
      
      {data.nodeType !== 'output' && (
        <Handle type="source" position={Position.Right} className="w-4 h-4 border-2 border-white" />
      )}
    </div>
  )
}