const STORAGE_KEY = 'algorithm-composer-flows'

export const saveFlow = (name, nodes, edges) => {
  const flows = getFlows()
  flows[name] = {
    nodes,
    edges,
    timestamp: new Date().toISOString()
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(flows))
}

export const loadFlow = (name) => {
  const flows = getFlows()
  return flows[name] || null
}

export const getFlows = () => {
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored ? JSON.parse(stored) : {}
}

export const deleteFlow = (name) => {
  const flows = getFlows()
  delete flows[name]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(flows))
}

export const exportFlow = (name, nodes, edges) => {
  const flow = { name, nodes, edges, timestamp: new Date().toISOString() }
  const blob = new Blob([JSON.stringify(flow, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${name}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export const importFlow = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const flow = JSON.parse(e.target.result)
        resolve(flow)
      } catch (error) {
        reject(error)
      }
    }
    reader.onerror = reject
    reader.readAsText(file)
  })
}