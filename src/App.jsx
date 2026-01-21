import { useEffect, useMemo, useState } from 'react'
import './App.css'

function App() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState({ prefix: [], contains: [] })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const normalizedQuery = query.trim().toLowerCase()

  const prefixMatches = useMemo(() => results.prefix ?? [], [results.prefix])
  const containsMatches = useMemo(() => results.contains ?? [], [results.contains])

  useEffect(() => {
    if (!normalizedQuery) {
      setResults({ prefix: [], contains: [] })
      setError('')
      return
    }

    const controller = new AbortController()

    const fetchResults = async () => {
      setLoading(true)
      setError('')
      try {
        const response = await fetch(
          `/api/videogames?q=${encodeURIComponent(normalizedQuery)}`,
          { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error('Erreur serveur')
        }

        const data = await response.json()
        setResults({
          prefix: Array.isArray(data.prefix) ? data.prefix : [],
          contains: Array.isArray(data.contains) ? data.contains : [],
        })
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Impossible de récupérer les données.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchResults()

    return () => controller.abort()
  }, [normalizedQuery])

  return (
    <div className="page">
      <header className="header">
        <h1>Autocomplétion jeux vidéo</h1>
        <p>Commence à taper le nom d’un jeu pour voir les suggestions.</p>
      </header>

      <div className="search">
        <label htmlFor="search-input">Recherche</label>
        <input
          id="search-input"
          type="text"
          placeholder="Ex: Zelda, Mario, Final Fantasy..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
        />
      </div>

      {normalizedQuery && (
        <ul className="suggestions">
          {prefixMatches.map((game) => (
            <li key={game.id} className="suggestion">
              <div className="title">{game.title}</div>
              <div className="meta">
                {game.genre} • {game.year ?? game.release_year} • {game.platform}
              </div>
            </li>
          ))}

          {prefixMatches.length > 0 && containsMatches.length > 0 && (
            <li className="divider">Autres résultats</li>
          )}

          {containsMatches.map((game) => (
            <li key={game.id} className="suggestion">
              <div className="title">{game.title}</div>
              <div className="meta">
                {game.genre} • {game.year ?? game.release_year} • {game.platform}
              </div>
            </li>
          ))}

          {loading && <li className="status">Chargement…</li>}
          {error && <li className="status error">{error}</li>}
          {!loading && !error && prefixMatches.length === 0 && containsMatches.length === 0 && (
            <li className="empty">Aucun résultat</li>
          )}
        </ul>
      )}
    </div>
  )
}

export default App
