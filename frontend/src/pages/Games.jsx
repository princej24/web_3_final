import React, { useEffect, useState } from 'react'
import api from '../api'
import GameForm from '../components/GameForm'

export default function Games(){
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    let mounted = true
    api.get('/api/games')
      .then(res=>{ if(mounted) setGames(res.data) })
      .catch(()=>{})
      .finally(()=>{ if(mounted) setLoading(false) })
    return ()=> mounted = false
  },[])

  function handleCreate(game){
    setGames(gs=>[...gs, game])
  }

  return (
    <section>
      <h2>Games</h2>
      <GameForm onCreate={handleCreate} />
      {loading ? <p>Loading…</p> : (
        <ul className="list">
          {games.map(g=> (
            <li key={g._id} className="card">
              <strong>{g.title}</strong>
              <div>Publisher: {g.publisher?.name || '—'}</div>
              <div>Platforms: {g.platforms?.join(', ') || '—'}</div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
