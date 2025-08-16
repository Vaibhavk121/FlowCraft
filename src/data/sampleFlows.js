export const sampleFlows = {
  "Simple Filter": {
    nodes: [
      {
        id: 'input-1',
        type: 'custom',
        position: { x: 100, y: 100 },
        data: { 
          label: 'input',
          nodeType: 'input',
          config: { dataset: 'numbers' }
        }
      },
      {
        id: 'filter-1',
        type: 'custom',
        position: { x: 300, y: 100 },
        data: { 
          label: 'filter',
          nodeType: 'filter',
          config: { expression: 'x => x > 50' }
        }
      },
      {
        id: 'output-1',
        type: 'custom',
        position: { x: 500, y: 100 },
        data: { 
          label: 'output',
          nodeType: 'output',
          config: { type: 'table' }
        }
      }
    ],
    edges: [
      { id: 'e1-2', source: 'input-1', target: 'filter-1' },
      { id: 'e2-3', source: 'filter-1', target: 'output-1' }
    ]
  },
  
  "Data Pipeline": {
    nodes: [
      {
        id: 'input-1',
        type: 'custom',
        position: { x: 50, y: 100 },
        data: { 
          label: 'input',
          nodeType: 'input',
          config: { dataset: 'numbers' }
        }
      },
      {
        id: 'filter-1',
        type: 'custom',
        position: { x: 200, y: 100 },
        data: { 
          label: 'filter',
          nodeType: 'filter',
          config: { expression: 'x => x > 25' }
        }
      },
      {
        id: 'map-1',
        type: 'custom',
        position: { x: 350, y: 100 },
        data: { 
          label: 'map',
          nodeType: 'map',
          config: { expression: 'x => x * 2' }
        }
      },
      {
        id: 'sort-1',
        type: 'custom',
        position: { x: 500, y: 100 },
        data: { 
          label: 'sort',
          nodeType: 'sort',
          config: { expression: '(a, b) => b - a' }
        }
      },
      {
        id: 'output-1',
        type: 'custom',
        position: { x: 650, y: 100 },
        data: { 
          label: 'output',
          nodeType: 'output',
          config: { type: 'bar' }
        }
      }
    ],
    edges: [
      { id: 'e1-2', source: 'input-1', target: 'filter-1' },
      { id: 'e2-3', source: 'filter-1', target: 'map-1' },
      { id: 'e3-4', source: 'map-1', target: 'sort-1' },
      { id: 'e4-5', source: 'sort-1', target: 'output-1' }
    ]
  },

  "Random Sampling": {
    nodes: [
      {
        id: 'rng-1',
        type: 'custom',
        position: { x: 100, y: 100 },
        data: { 
          label: 'rng',
          nodeType: 'rng',
          config: { min: 1, max: 100, count: 50 }
        }
      },
      {
        id: 'sample-1',
        type: 'custom',
        position: { x: 300, y: 100 },
        data: { 
          label: 'sample',
          nodeType: 'sample',
          config: { count: 10 }
        }
      },
      {
        id: 'sort-1',
        type: 'custom',
        position: { x: 500, y: 100 },
        data: { 
          label: 'sort',
          nodeType: 'sort',
          config: { expression: '(a, b) => a - b' }
        }
      },
      {
        id: 'output-1',
        type: 'custom',
        position: { x: 700, y: 100 },
        data: { 
          label: 'output',
          nodeType: 'output',
          config: { type: 'line' }
        }
      }
    ],
    edges: [
      { id: 'e1-2', source: 'rng-1', target: 'sample-1' },
      { id: 'e2-3', source: 'sample-1', target: 'sort-1' },
      { id: 'e3-4', source: 'sort-1', target: 'output-1' }
    ]
  }
}