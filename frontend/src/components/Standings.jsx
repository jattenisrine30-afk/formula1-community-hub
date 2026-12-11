import { useEffect, useState } from 'react'
import { getStandings } from '../api'

function Standings({ year }) {
  const [rows, setRows] = useState([])
  const [round, setRound] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getStandings(year)
      .then((data) => {
        const list = data.MRData.StandingsTable.StandingsLists[0]
        if (list) {
          setRows(list.DriverStandings)
          setRound(list.round)
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [year])

  if (loading) return <p>Chargement du classement...</p>
  if (error) return <p className="error">Erreur : {error}</p>

  return (
    <div>
      <h2>Classement pilotes {year}</h2>
      {round && <p className="muted">Après la course {round}</p>}
      {rows.length === 0 && <p className="muted">Aucun classement pour cette saison.</p>}

      {rows.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Pos</th>
              <th>Pilote</th>
              <th>Écurie</th>
              <th>Victoires</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, index) => (
              <tr key={index}>
                <td>{r.position}</td>
                <td>
                  {r.Driver.givenName} {r.Driver.familyName}
                </td>
                <td>{r.Constructors && r.Constructors.length > 0 ? r.Constructors[0].name : ''}</td>
                <td>{r.wins}</td>
                <td>{r.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default Standings