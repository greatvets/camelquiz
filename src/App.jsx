import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <header className="header">
        <img src="/greatvets-logo.png" alt="GreatVets" className="logo" />
        <h1>CamelQuiz</h1>
        <img src="/ivsa-logo.png" alt="IVSA" className="logo" />
      </header>
      
      <main className="main">
        <h2>Welcome to CamelQuiz</h2>
        <p>A quiz application for camel enthusiasts and veterinarians</p>
        
        <div className="demo-section">
          <button onClick={() => setCount((count) => count + 1)}>
            Counter: {count}
          </button>
          <p>Click the button to test interactivity</p>
        </div>
        
        <div className="info">
          <h3>Getting Started</h3>
          <ul>
            <li>Edit <code>src/App.jsx</code> to customize the app</li>
            <li>Run <code>npm run dev</code> to start development</li>
            <li>Run <code>npm run build</code> to create production build</li>
          </ul>
        </div>
      </main>
      
      <footer className="footer">
        <p>&copy; 2024 GreatVets & IVSA. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
