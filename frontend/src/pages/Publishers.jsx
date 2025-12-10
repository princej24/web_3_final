import React, { useEffect, useState } from 'react'
import api from '../api'
import PublisherForm from '../components/PublisherForm'

export default function Publishers(){
  const [publishers, setPublishers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    let mounted = true
    api.get('/api/publishers')
      .then(res=>{ if(mounted) setPublishers(res.data) })
      .catch(()=>{})
      .finally(()=>{ if(mounted) setLoading(false) })
    return ()=> mounted = false
  },[])

  function handleCreate(pub){
    setPublishers(pubs=>[...pubs, pub])
  }

  return (
    <section>
      <h2>Publishers</h2>
      <PublisherForm onCreate={handleCreate} />
      {loading ? <p>Loading…</p> : (
        <ul className="list">
          {publishers.map(p=> (
            <li key={p._id} className="card">
              <strong>{p.name}</strong>
              <div>{p.country || '—'}</div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
