import Dashboard from './pages/Dashboard'
import { GenerationProvider } from './context/GenerationContext'
import GenerationPanel from './components/GenerationPanel'

function App() {
  return (
    <GenerationProvider>
      <Dashboard />
      <GenerationPanel />
    </GenerationProvider>
  )
}

export default App
