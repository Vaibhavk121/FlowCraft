export const sampleDatasets = {
  numbers: {
    name: 'Numbers',
    data: Array.from({ length: 100 }, (_, i) => Math.floor(Math.random() * 100) + 1)
  },
  
  timeseries: {
    name: 'Time Series',
    data: Array.from({ length: 50 }, (_, i) => ({
      timestamp: new Date(2024, 0, i + 1).toISOString().split('T')[0],
      value: Math.sin(i * 0.1) * 50 + 50 + Math.random() * 10
    }))
  },
  
  text: {
    name: 'Text Data',
    data: [
      'apple', 'banana', 'cherry', 'date', 'elderberry',
      'fig', 'grape', 'honeydew', 'kiwi', 'lemon',
      'mango', 'nectarine', 'orange', 'papaya', 'quince',
      'raspberry', 'strawberry', 'tangerine', 'ugli', 'vanilla'
    ]
  },
  
  geo: {
    name: 'Geographic Points',
    data: Array.from({ length: 30 }, () => ({
      lat: (Math.random() - 0.5) * 180,
      lng: (Math.random() - 0.5) * 360,
      name: `Point ${Math.floor(Math.random() * 1000)}`
    }))
  }
}

export const getDataset = (name) => {
  return sampleDatasets[name]?.data || []
}