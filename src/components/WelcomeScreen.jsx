import { useState } from 'react'
import { Play, MousePointer, Zap, Code, X } from 'lucide-react'

export default function WelcomeScreen({ onClose }) {
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    {
      title: "Welcome to FlowCraft! 🔮",
      content: (
        <div className="space-y-4">
          <p className="text-lg text-gray-700">
            Build visual algorithms by dragging and connecting nodes. No coding required!
          </p>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-2">What you can do:</h3>
            <ul className="space-y-2 text-blue-700">
              <li>• Create data processing pipelines visually</li>
              <li>• See your algorithm run with animated data flow</li>
              <li>• Export clean JavaScript code</li>
              <li>• Save and share your creations</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Step 1: Drag Nodes 🎯",
      content: (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <MousePointer className="w-8 h-8 text-blue-600" />
            <p className="text-gray-700">
              Drag nodes from the left panel onto the canvas to build your algorithm
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Available Nodes:</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>📊 <strong>Input:</strong> Load data</div>
              <div>🔍 <strong>Filter:</strong> Remove items</div>
              <div>🔄 <strong>Map:</strong> Transform data</div>
              <div>📈 <strong>Sort:</strong> Order items</div>
              <div>🎲 <strong>Sample:</strong> Random selection</div>
              <div>📤 <strong>Output:</strong> Show results</div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Step 2: Connect & Configure ⚡",
      content: (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <Zap className="w-8 h-8 text-yellow-600" />
            <p className="text-gray-700">
              Connect nodes by dragging from the right edge to the left edge of another node
            </p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h3 className="font-semibold text-yellow-800 mb-2">Configuration Tips:</h3>
            <ul className="space-y-1 text-yellow-700 text-sm">
              <li>• Click the ⚙️ icon on any node to configure it</li>
              <li>• Use simple expressions like <code className="bg-white px-1 rounded">x => x > 10</code></li>
              <li>• Start with an Input node and end with an Output node</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Step 3: Run & Export 🚀",
      content: (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <Play className="w-8 h-8 text-green-600" />
            <p className="text-gray-700">
              Hit the Play button to see your algorithm in action with animated data flow
            </p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-800 mb-2">Keyboard Shortcuts:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-green-700">
              <div><kbd className="bg-white px-2 py-1 rounded">Space</kbd> Run/Stop</div>
              <div><kbd className="bg-white px-2 py-1 rounded">Ctrl+R</kbd> Reset</div>
              <div><kbd className="bg-white px-2 py-1 rounded">Delete</kbd> Remove selected</div>
              <div><kbd className="bg-white px-2 py-1 rounded">Ctrl+Enter</kbd> Run algorithm</div>
            </div>
          </div>
        </div>
      )
    }
  ]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">{steps[currentStep].title}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mb-8">
            {steps[currentStep].content}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex space-x-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full ${
                    index === currentStep ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-3">
              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Previous
                </button>
              )}
              
              {currentStep < steps.length - 1 ? (
                <button
                  onClick={() => setCurrentStep(currentStep + 1)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={onClose}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Start Building! 🚀
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}