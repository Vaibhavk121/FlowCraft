import AlgorithmComposer from './components/AlgorithmComposer'
import './components/TestRunner' // Import test runner for development
import './style.css'

function App() {
  return (
    <div className="h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-3 shadow-lg">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">🔮 FlowCraft</h1>
          <p className="text-blue-100 text-sm hidden md:block">Visual Algorithm Builder - Drag, Connect, Create</p>
        </div>
      </header>
      <AlgorithmComposer />
    </div>
  )
}

export default App
