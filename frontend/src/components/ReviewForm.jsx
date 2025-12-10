import React, { useState, useEffect } from 'react'
import api from '../api'

export default function ReviewForm({ onCreate }){
  const [game, setGame] = useState('')
  const [reviewerName, setReviewerName] = useState('')
  const [rating, setRating] = useState('')
  const [comment, setComment] = useState('')
  const [games, setGames] = useState([])

  useEffect(()=>{
    api.get('/api/games').then(res=>setGames(res.data))
  },[])

  async function submit(e){
    e.preventDefault()
    try{
      const res = await api.post('/api/reviews', {
        game,
        reviewerName,
        rating: Number(rating),
        comment
      })
      setGame(''); setReviewerName(''); setRating(''); setComment('')
      if(onCreate) onCreate(res.data)
    }catch(err){
      alert('Failed to create review')
    }
  }

  return (
    <form onSubmit={submit} className="card">
      <h3>Create Review</h3>
      <label>Game</label>
      <select value={game} onChange={e=>setGame(e.target.value)} required>
        <option value="">Select…</option>
        {games.map(g=>(<option key={g._id} value={g._id}>{g.title}</option>))}
      </select>
      <label>Reviewer Name</label>
      <input value={reviewerName} onChange={e=>setReviewerName(e.target.value)} required />
      <label>Rating (0-10)</label>
      <input type="number" min="0" max="10" value={rating} onChange={e=>setRating(e.target.value)} required />
      <label>Comment</label>
      <input value={comment} onChange={e=>setComment(e.target.value)} />
      <div style={{marginTop:8}}>
        <button type="submit">Create</button>
      </div>
    </form>
  )
}
