import React, { useState } from 'react'
import api from '../api'

export default function PublisherForm({ onCreate }){
  const [name, setName] = useState('')
  const [country, setCountry] = useState('')

  async function submit(e){
    e.preventDefault()
    try{
      const res = await api.post('/api/publishers', { name, country })
      setName(''); setCountry('')
      if(onCreate) onCreate(res.data)
    }catch(err){
      console.error(err)
      alert('Failed to create publisher')
    }
  }

  return (
    <form onSubmit={submit} className="card">
      <h3>Create Publisher</h3>
      <label>Name</label>
      <input value={name} onChange={e=>setName(e.target.value)} required />
      <label>Country</label>
      <input value={country} onChange={e=>setCountry(e.target.value)} />
      <div style={{marginTop:8}}>
        <button type="submit">Create</button>
      </div>
    </form>
  )
}
