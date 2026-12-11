import { useEffect, useState } from 'react'
import { getPosts, createPost, deletePost } from '../api'

function Posts({ auth }) {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [round, setRound] = useState('')
  const [content, setContent] = useState('')
  const [reload, setReload] = useState(0)

  // Charge les réactions au départ et à chaque demande d'actualisation
  useEffect(() => {
    getPosts()
      .then(setPosts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [reload])

  // Actualisation automatique toutes les 15 secondes : on voit les réactions des autres fans
  useEffect(() => {
    const id = setInterval(() => setReload((n) => n + 1), 15000)
    return () => clearInterval(id)
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    try {
      await createPost(Number(round), content, auth.token)
      setRound('')
      setContent('')
      setReload((n) => n + 1)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Supprimer cette réaction ? Cette action est définitive.')) {
      return
    }
    setError(null)
    try {
      await deletePost(id, auth.token)
      setReload((n) => n + 1)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div>
      <div className="row">
        <h2>Réactions des fans</h2>
        <button onClick={() => setReload((n) => n + 1)}>Actualiser</button>
      </div>

      {auth ? (
        <form className="panel" onSubmit={handleSubmit}>
          <label>
            Numéro de course
            <input
              type="number"
              min="1"
              value={round}
              onChange={(e) => setRound(e.target.value)}
              required
            />
          </label>
          <label>
            Ta réaction (500 caractères max)
            <textarea
              maxLength={500}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </label>
          <button type="submit">Publier</button>
        </form>
      ) : (
        <p className="muted">Connecte-toi pour publier une réaction.</p>
      )}

      {error && <p className="error">{error}</p>}
      {loading && <p>Chargement...</p>}
      {!loading && posts.length === 0 && <p className="muted">Aucune réaction pour le moment.</p>}

      <ul className="list">
        {posts.map((p) => (
          <li key={p.id} className="post">
            <div>
              <strong>{p.username}</strong>{' '}
              <span className="muted">
                course {p.raceRound} - {new Date(p.createdAt).toLocaleString('fr-FR')}
              </span>
            </div>
            <p>{p.content}</p>
            {auth && auth.username === p.username && (
              <button className="danger" onClick={() => handleDelete(p.id)}>
                Supprimer
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Posts