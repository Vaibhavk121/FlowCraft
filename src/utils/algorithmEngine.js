import { getDataset } from '../data/sampleDatasets'

export class AlgorithmEngine {
  constructor(nodes, edges) {
    this.nodes = nodes
    this.edges = edges
    this.executionOrder = this.getExecutionOrder()
  }

  // Simple topological sort to determine execution order
  getExecutionOrder() {
    const nodeMap = new Map(this.nodes.map(node => [node.id, node]))
    const inDegree = new Map(this.nodes.map(node => [node.id, 0]))
    const adjList = new Map(this.nodes.map(node => [node.id, []]))

    // Build adjacency list and calculate in-degrees
    this.edges.forEach(edge => {
      adjList.get(edge.source).push(edge.target)
      inDegree.set(edge.target, inDegree.get(edge.target) + 1)
    })

    // Topological sort using Kahn's algorithm
    const queue = []
    const result = []

    // Find all nodes with no incoming edges
    for (const [nodeId, degree] of inDegree) {
      if (degree === 0) {
        queue.push(nodeId)
      }
    }

    while (queue.length > 0) {
      const nodeId = queue.shift()
      result.push(nodeMap.get(nodeId))

      // Reduce in-degree for adjacent nodes
      for (const neighbor of adjList.get(nodeId)) {
        inDegree.set(neighbor, inDegree.get(neighbor) - 1)
        if (inDegree.get(neighbor) === 0) {
          queue.push(neighbor)
        }
      }
    }

    return result
  }

  // Execute a single node
  executeNode(node, inputData) {
    const { nodeType, config } = node.data

    try {
      switch (nodeType) {
        case 'input':
          return getDataset(config.dataset || 'numbers')

        case 'filter':
          const filterFn = new Function('x', `return (${config.expression || 'true'})`)
          return inputData.filter(filterFn)

        case 'map':
          const mapFn = new Function('x', `return (${config.expression || 'x'})`)
          return inputData.map(mapFn)

        case 'reduce':
          const reduceFn = new Function('acc', 'x', `return (${config.expression || 'acc + x'})`)
          return inputData.reduce(reduceFn, config.initial || 0)

        case 'sort':
          const sortFn = new Function('a', 'b', `return (${config.expression || 'a - b'})`)
          return [...inputData].sort(sortFn)

        case 'sample':
          const count = Math.min(config.count || 10, inputData.length)
          return inputData.sort(() => 0.5 - Math.random()).slice(0, count)

        case 'window':
          const windowSize = config.size || 5
          const windows = []
          for (let i = 0; i <= inputData.length - windowSize; i++) {
            windows.push(inputData.slice(i, i + windowSize))
          }
          return windows

        case 'rng':
          const min = config.min || 0
          const max = config.max || 100
          const rngCount = config.count || 10
          return Array.from({ length: rngCount }, () => 
            Math.random() * (max - min) + min
          )

        case 'branch':
          const conditionFn = new Function('x', `return (${config.condition || 'true'})`)
          return {
            true: inputData.filter(conditionFn),
            false: inputData.filter(x => !conditionFn(x))
          }

        case 'output':
          return inputData

        default:
          return inputData
      }
    } catch (error) {
      console.error(`Error executing node ${node.id}:`, error)
      return inputData
    }
  }

  // Execute the entire algorithm
  async execute(onStepComplete) {
    let dataMap = new Map()
    
    for (let i = 0; i < this.executionOrder.length; i++) {
      const node = this.executionOrder[i]
      
      // Get input data for this node
      let inputData = []
      
      if (node.data.nodeType === 'input') {
        inputData = []
      } else {
        // Find incoming edges
        const incomingEdges = this.edges.filter(edge => edge.target === node.id)
        if (incomingEdges.length > 0) {
          // For simplicity, use data from the first incoming edge
          const sourceNodeId = incomingEdges[0].source
          inputData = dataMap.get(sourceNodeId) || []
        }
      }

      // Execute the node
      const outputData = this.executeNode(node, inputData)
      dataMap.set(node.id, outputData)

      // Call step completion callback
      if (onStepComplete) {
        await onStepComplete(node, outputData, i)
      }

      // Add a small delay for animation
      await new Promise(resolve => setTimeout(resolve, 500))
    }

    // Return final output (from output nodes)
    const outputNodes = this.nodes.filter(node => node.data.nodeType === 'output')
    if (outputNodes.length > 0) {
      return dataMap.get(outputNodes[0].id) || []
    }

    return []
  }

  // Calculate complexity estimate
  getComplexityEstimate() {
    let complexity = 'O(1)'
    
    for (const node of this.nodes) {
      const { nodeType } = node.data
      
      switch (nodeType) {
        case 'sort':
          complexity = 'O(n log n)'
          break
        case 'filter':
        case 'map':
        case 'reduce':
          if (complexity === 'O(1)') complexity = 'O(n)'
          break
        case 'window':
          complexity = 'O(n²)'
          break
      }
    }
    
    return complexity
  }

  // Calculate weirdness score (0-100)
  getWeirdnessScore() {
    let score = 0
    
    for (const node of this.nodes) {
      const { nodeType } = node.data
      
      switch (nodeType) {
        case 'rng':
          score += 30
          break
        case 'sample':
          score += 20
          break
        case 'branch':
          score += 15
          break
        case 'window':
          score += 10
          break
      }
    }
    
    return Math.min(score, 100)
  }
}