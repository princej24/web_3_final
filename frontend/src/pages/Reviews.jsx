import React, { useEffect, useState } from 'react'
import api from '../api'
import ReviewForm from '../components/ReviewForm'

export default function Reviews(){
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    let mounted = true
    api.get('/api/reviews')
      .then(res=>{ if(mounted) setReviews(res.data) })
      .catch(()=>{})
      .finally(()=>{ if(mounted) setLoading(false) })
    return ()=> mounted = false
  },[])

  function handleCreate(review){
    setReviews(rs=>[...rs, review])
  }

  return (
    <section>
      <h2>Reviews</h2>
      <ReviewForm onCreate={handleCreate} />
      {loading ? <p>Loading…</p> : (
        <ul className="list">
          {reviews.map(r=> (
            <li key={r._id} className="card">
              <strong>{r.reviewerName}</strong>
              <div>Game: {r.game?.title || '—'}</div>
              <div>Rating: {r.rating}</div>
              <div>{r.comment}</div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
