import { useEffect, useState } from 'react'
import { getRaces, getResults } from '../api'

function Races({ year }) {
  const [races, setRaces] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selected, setSelected] = useState(null)
  const [results, setResults] = useState([])
  const [resultsMessage, setResultsMessage] = useState('')

  useEffect(() => {
    getRaces(year)
      .then((data) => setRaces(data.MRData.RaceTable.Races))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [year])

  function showResults(race) {
    setSelected(race)
    setResults([])
    setResultsMessage('Chargement des résultats...')
    getResults(year, race.round)
      .then((data) => {
        const found = data.MRData.RaceTable.Races[0]
        if (found && found.Results && found.Results.length > 0) {
          setResults(found.Results)
          setResultsMessage('')
        } else {
          setResultsMessage('Pas encore de résultats pour cette course.')
        }
      })
      .catch((err) => setResultsMessage(`Erreur : ${err.message}`))
  }

  if (loading) return <p>Chargement du calendrier...</p>
  if (error) return <p className="error">Erreur : {error}</p>

  return (
    <div>
      <h2>Calendrier {year}</h2>
      <p className="muted">Clique sur une course pour voir ses résultats.</p>

      {races.length === 0 && <p className="muted">Aucune course trouvée pour cette saison.</p>}

      <ul className="list">
        {races.map((race) => (
          <li key={race.round}>
            <button className="link" onClick={() => showResults(race)}>
              Round {race.round} : {race.raceName}
            </button>
            <span className="muted">
              {' '}
              {race.Circuit.Location.country} - {race.date}
            </span>
          </li>
        ))}
      </ul>

      {selected && (
        <section className="panel">
          <h3>Résultats : {selected.raceName}</h3>
          {resultsMessage && <p>{resultsMessage}</p>}
          {results.length > 0 && (
            <table>
              <thead>
                <tr>
                  <th>Pos</th>
                  <th>Pilote</th>
                  <th>Écurie</th>
                  <th>Temps / statut</th>
                  <th>Pts</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, index) => (
                  <tr key={index}>
                    <td>{r.position}</td>
                    <td>
                      {r.Driver.givenName} {r.Driver.familyName}
                    </td>
                    <td>{r.Constructor.name}</td>
                    <td>{r.Time ? r.Time.time : r.status}</td>
                    <td>{r.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}
    </div>
  )
}

export default Races