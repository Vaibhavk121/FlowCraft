import { Database, Filter, Map, BarChart3, ArrowUpDown, Shuffle, Eye, GitBranch, FileOutput, Dice1 } from 'lucide-react'

const nodeTypes = [
  { type: 'input', label: 'Input', icon: Database, description: 'CSV upload or sample dataset' },
  { type: 'filter', label: 'Filter', icon: Filter, description: 'Filter data with predicate' },
  { type: 'map', label: 'Map', icon: Map, description: 'Transform each item' },
  { type: 'reduce', label: 'Reduce', icon: BarChart3, description: 'Aggregate data' },
  { type: 'sort', label: 'Sort', icon: ArrowUpDown, description: 'Sort data' },
  { type: 'sample', label: 'Sample', icon: Shuffle, description: 'Random sample' },
  { type: 'window', label: 'Window', icon: Eye, description: 'Sliding window' },
  { type: 'rng', label: 'RNG', icon: Dice1, description: 'Random number generator' },
  { type: 'branch', label: 'Branch', icon: GitBranch, description: 'Conditional branching' },
  { type: 'output', label: 'Output', icon: FileOutput, description: 'Table or chart output' },
]

export default function NodePalette() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType)
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4 h-full overflow-auto">
      <h2 className="text-lg font-semibold mb-4 text-gray-800 hidden md:block">Node Palette</h2>
      <div className="space-y-2">
        {nodeTypes.map(({ type, label, icon: Icon, description }) => (
          <div
            key={type}
            className="flex items-center p-3 bg-gray-50 rounded-lg cursor-grab hover:bg-gray-100 transition-colors active:bg-gray-200"
            draggable
            onDragStart={(event) => onDragStart(event, type)}
          >
            <Icon className="w-5 h-5 mr-3 text-blue-600 flex-shrink-0" />
            <div className="min-w-0">
              <div className="font-medium text-sm text-gray-800">{label}</div>
              <div className="text-xs text-gray-500 truncate">{description}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-3 bg-blue-50 rounded-lg">
        <h3 className="font-medium text-blue-800 text-sm mb-2">💡 Quick Tips</h3>
        <ul className="text-xs text-blue-700 space-y-1">
          <li>• Start with an Input node</li>
          <li>• End with an Output node</li>
          <li>• Connect nodes left to right</li>
          <li>• Click ⚙️ to configure</li>
        </ul>
      </div>
    </div>
  )
}