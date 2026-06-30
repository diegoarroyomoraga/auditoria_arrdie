import { useState } from 'react'
import './App.css'
import Activos from './components/Activos'
import Comandos from './components/Comandos'
import Controles from './components/Controles'
import Matriz from './components/Matriz'
import Prompts from './components/Prompts'
import Recuperacion from './components/Recuperacion'
import Resumen from './components/Resumen'
import Sqli from './components/Sqli'
import Xss from './components/Xss'

const sections = [
  { id: 'resumen', label: 'Resumen' },
  { id: 'sqli', label: 'SQL Injection' },
  { id: 'xss', label: 'XSS' },
  { id: 'comandos', label: 'Command Injection' },
  { id: 'activos', label: 'Activos' },
  { id: 'matriz', label: 'Matriz de Riesgos' },
  { id: 'controles', label: 'Controles' },
  { id: 'recuperacion', label: 'Recuperación' },
  { id: 'prompts', label: 'Prompts' },
]

function App() {
  const [selectedSection, setSelectedSection] = useState('resumen')

  const renderSection = () => {
    switch (selectedSection) {
      case 'sqli':
        return <Sqli />
      case 'xss':
        return <Xss />
      case 'comandos':
        return <Comandos />
      case 'activos':
        return <Activos />
      case 'matriz':
        return <Matriz />
      case 'controles':
        return <Controles />
      case 'recuperacion':
        return <Recuperacion />
      case 'prompts':
        return <Prompts />
      default:
        return <Resumen />
    }
  }

  return (
    <div className="report-shell">
      <header className="report-header">
        <p className="report-label">Informe técnico de auditoría de seguridad informática</p>
        <h1>Informe técnico de auditoría</h1>
        <p className="report-intro">
          Evaluación de riesgos y hallazgos basados en los archivos Markdown del informe técnico.
        </p>
        <nav className="report-nav" aria-label="Navegación del informe">
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <button
                  type="button"
                  className={section.id === selectedSection ? 'nav-link active' : 'nav-link'}
                  onClick={() => setSelectedSection(section.id)}
                >
                  {section.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="report-main">{renderSection()}</main>
    </div>
  )
}

export default App
