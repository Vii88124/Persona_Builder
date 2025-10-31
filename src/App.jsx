import { useState } from 'react'
import PersonaForm from './components/PersonaForm'
import PersonaCard from './components/PersonaCard'
import './App.css'

function App() {
  const [persona, setPersona] = useState({
    name: '',
    age: '',
    role: '',
    goals: '',
    frustrations: '',
    imageUrl: '',
    bio: ''
  })

  const handleChange = (field, value) => {
    setPersona(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Persona Builder</h1>
        <p>Create and preview your user personas in real-time</p>
      </header>
      
      <div className="main-content">
        <div className="form-section">
          <PersonaForm persona={persona} onChange={handleChange} />
        </div>
        
        <div className="preview-section">
          <h2 className="preview-title">Live Preview</h2>
          <div className="preview-content">
            <PersonaCard persona={persona} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

