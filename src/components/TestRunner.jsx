// Simple test to verify core functionality
import { AlgorithmEngine } from '../utils/algorithmEngine'
import { sampleFlows } from '../data/sampleFlows'

export function testAlgorithmEngine() {
  console.log('🧪 Testing FlowCraft Algorithm Engine...')
  
  try {
    // Test with sample flow
    const sampleFlow = sampleFlows['Simple Filter']
    const engine = new AlgorithmEngine(sampleFlow.nodes, sampleFlow.edges)
    
    console.log('✅ Engine created successfully')
    console.log('📊 Complexity:', engine.getComplexityEstimate())
    console.log('🎲 Weirdness:', engine.getWeirdnessScore())
    
    // Test execution order
    const order = engine.getExecutionOrder()
    console.log('🔄 Execution order:', order.map(n => n.data.nodeType))
    
    console.log('✅ All tests passed!')
    return true
  } catch (error) {
    console.error('❌ Test failed:', error)
    return false
  }
}

// Auto-run test in development
if (import.meta.env.DEV) {
  setTimeout(() => testAlgorithmEngine(), 1000)
}