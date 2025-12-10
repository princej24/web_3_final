import React, { useState, useEffect } from 'react'
import api from '../api'

export default function GameForm({ onCreate }){
  const [title, setTitle] = useState('')
  const [publisher, setPublisher] = useState('')
  const [releaseDate, setReleaseDate] = useState('')
  const [platforms, setPlatforms] = useState('')
  const [genres, setGenres] = useState('')
  const [publishers, setPublishers] = useState([])

  useEffect(()=>{
    api.get('/api/publishers').then(res=>setPublishers(res.data))
  },[])

  async function submit(e){
    e.preventDefault()
    try{
      const res = await api.post('/api/games', {
        title,
        publisher,
        releaseDate,
        platforms: platforms.split(',').map(s=>s.trim()).filter(Boolean),
        genres: genres.split(',').map(s=>s.trim()).filter(Boolean)
      })
      setTitle(''); setPublisher(''); setReleaseDate(''); setPlatforms(''); setGenres('')
      if(onCreate) onCreate(res.data)
    }catch(err){
      alert('Failed to create game')
    }
  }

  return (
    <form onSubmit={submit} className="card">
      <h3>Create Game</h3>
      <label>Title</label>
      <input value={title} onChange={e=>setTitle(e.target.value)} required />
      <label>Publisher</label>
      <select value={publisher} onChange={e=>setPublisher(e.target.value)} required>
        <option value="">Select…</option>
        {publishers.map(p=>(<option key={p._id} value={p._id}>{p.name}</option>))}
      </select>
      <label>Release Date</label>
      <input type="date" value={releaseDate} onChange={e=>setReleaseDate(e.target.value)} />
      <label>Platforms (comma separated)</label>
      <input value={platforms} onChange={e=>setPlatforms(e.target.value)} />
      <label>Genres (comma separated)</label>
      <input value={genres} onChange={e=>setGenres(e.target.value)} />
      <div style={{marginTop:8}}>
        <button type="submit">Create</button>
      </div>
    </form>
  )
}
