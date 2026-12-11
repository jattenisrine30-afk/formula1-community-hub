import { useState } from 'react'
import './App.css'
import Races from './components/Races'
import Standings from './components/Standings'
import Posts from './components/Posts'
import AuthForm from './components/AuthForm'

// Années disponibles : de l'année en cours jusqu'à 1950
const currentYear = new Date().getFullYear()
const years = Array.from({ length: currentYear - 1949 }, (_, i) => currentYear - i)

function App() {
  const [tab, setTab] = useState('races')
  const [year, setYear] = useState(currentYear)
  const [auth, setAuth] = useState(() => {
    const saved = localStorage.getItem('auth')
    return saved ? JSON.parse(saved) : null
  })

  function handleLogin(data) {
    setAuth(data)
    localStorage.setItem('auth', JSON.stringify(data))
    setTab('posts')
  }

  function handleLogout() {
    setAuth(null)
    localStorage.removeItem('auth')
    setTab('races')
  }

  return (
    <div className="app">
      <header>
        <h1>F1 Community Hub</h1>
        <nav>
          <button className={tab === 'races' ? 'active' : ''} onClick={() => setTab('races')}>
            Calendrier
          </button>
          <button className={tab === 'standings' ? 'active' : ''} onClick={() => setTab('standings')}>
            Classement
          </button>
          <button className={tab === 'posts' ? 'active' : ''} onClick={() => setTab('posts')}>
            Réactions
          </button>

          {(tab === 'races' || tab === 'standings') && (
            <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
              {years.map((y) => (
                <option key={y} value={y}>
                  Saison {y}
                </option>
              ))}
            </select>
          )}

          {auth ? (
            <>
              <span className="muted">Connecté : {auth.username}</span>
              <button onClick={handleLogout}>Déconnexion</button>
            </>
          ) : (
            <button className={tab === 'auth' ? 'active' : ''} onClick={() => setTab('auth')}>
              Connexion
            </button>
          )}
        </nav>
      </header>

      <main>
        {tab === 'races' && <Races key={year} year={year} />}
        {tab === 'standings' && <Standings key={year} year={year} />}
        {tab === 'posts' && <Posts auth={auth} />}
        {tab === 'auth' && <AuthForm onLogin={handleLogin} />}
      </main>
    </div>
  )
}

export default App