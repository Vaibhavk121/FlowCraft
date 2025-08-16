# 🔮 FlowCraft - Visual Algorithm Builder

**Build algorithms visually by dragging and connecting nodes. No coding required!**

![FlowCraft Demo](public/demo.png)

## ✨ Features

- **Visual Node Editor**: Drag and drop nodes to build your algorithm
- **Live Animation**: Watch data flow through your algorithm in real-time
- **Code Export**: Generate clean JavaScript code from your visual flow
- **Sample Datasets**: Built-in datasets (numbers, time-series, text, geo points)
- **Save & Share**: Save flows locally and export/import JSON files
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Keyboard Shortcuts**: Speed up your workflow

## 🚀 Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:5173`

## 🎯 How to Use

### 1. **Drag Nodes**
- Drag nodes from the left palette onto the canvas
- Available nodes: Input, Filter, Map, Reduce, Sort, Sample, Window, RNG, Branch, Output

### 2. **Connect Nodes**
- Connect nodes by dragging from the right edge (●) to the left edge (●) of another node
- Data flows from left to right through your connections

### 3. **Configure Nodes**
- Click the ⚙️ icon on any node to configure it
- Use simple JavaScript expressions like `x => x > 10` or `x => x * 2`

### 4. **Run Your Algorithm**
- Click the **Run** button to execute your algorithm
- Watch animated tokens flow through your connections
- View results in the output panel (table or charts)

## 🎮 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Space` | Run/Stop algorithm |
| `Ctrl+R` | Reset algorithm |
| `Ctrl+Enter` | Run algorithm |
| `Delete` | Delete selected nodes/edges |

## 📱 Mobile Support

FlowCraft is fully responsive:
- **Mobile**: Use hamburger menu (☰) to access node palette
- **Tablet**: Touch-friendly interface with larger touch targets
- **Desktop**: Full-featured experience with all panels visible

## 🧩 Node Types

### Input Nodes
- **Input**: Load sample datasets or CSV files
- **RNG**: Generate random numbers

### Processing Nodes
- **Filter**: Remove items based on condition
- **Map**: Transform each data item
- **Reduce**: Aggregate data into single value
- **Sort**: Order data items
- **Sample**: Random sampling
- **Window**: Sliding window operations
- **Branch**: Conditional data splitting

### Output Nodes
- **Output**: Display results as table, line chart, or bar chart

## 💡 Example Flows

### Simple Filter
```
Input (numbers) → Filter (x > 50) → Output (table)
```

### Data Pipeline
```
Input → Filter → Map (x * 2) → Sort → Output (chart)
```

### Random Analysis
```
RNG → Sample → Sort → Output
```

## 🔧 Configuration Examples

### Filter Node
```javascript
x => x > 50          // Keep numbers greater than 50
x => x.length > 5    // Keep strings longer than 5 chars
x => x.value !== null // Keep objects with non-null values
```

### Map Node
```javascript
x => x * 2           // Double each number
x => x.toUpperCase() // Convert strings to uppercase
x => ({ ...x, processed: true }) // Add property to objects
```

### Sort Node
```javascript
(a, b) => a - b      // Sort numbers ascending
(a, b) => b - a      // Sort numbers descending
(a, b) => a.name.localeCompare(b.name) // Sort objects by name
```

## 🎨 Customization

### Adding New Node Types
1. Add node definition to `src/components/NodePalette.jsx`
2. Add execution logic to `src/utils/algorithmEngine.js`
3. Add configuration UI to `src/components/CustomNode.jsx`

### Custom Datasets
Add your datasets to `src/data/sampleDatasets.js`:
```javascript
export const sampleDatasets = {
  myData: {
    name: 'My Custom Data',
    data: [1, 2, 3, 4, 5]
  }
}
```

## 🛠 Development

### Project Structure
```
src/
├── components/          # React components
│   ├── AlgorithmComposer.jsx
│   ├── NodePalette.jsx
│   ├── CustomNode.jsx
│   ├── OutputPanel.jsx
│   └── WelcomeScreen.jsx
├── data/               # Sample data and flows
├── utils/              # Algorithm engine and storage
└── App.jsx            # Main app component
```

### Technologies Used
- **React 19** - UI framework
- **ReactFlow** - Node editor
- **Recharts** - Data visualization
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Vite** - Build tool

## 📄 License

MIT License - feel free to use this project for learning and building!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 🐛 Issues & Support

Found a bug or have a feature request? Please open an issue on GitHub.

---

**Happy algorithm building! 🔮✨**