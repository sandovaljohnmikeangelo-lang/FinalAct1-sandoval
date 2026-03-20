import './App.css'
import HTTPMethodsDemo from './HTTPMethodsDemo'

function App() {
  return (
    <div className="app-shell">
      <div className="hero">
        <div className="hero-heading">
          <p className="eyebrow">React CRUD Demo</p>
          <h1>User CRUD with Smooth UI</h1>
          <p className="subtext">Perform GET, PUT, DELETE operations with a clean, modern table design.</p>
        </div>
        <div className="hero-card">
          <HTTPMethodsDemo />
        </div>
      </div>
    </div>
  )
}

export default App