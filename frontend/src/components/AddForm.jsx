import { useState } from 'react'

function AddForm({ onAdd }) {
  const [form, setForm] = useState({ title: '', author: '', year: '', genre: '' })

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.id]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onAdd({ ...form, year: Number(form.year) })
    setForm({ title: '', author: '', year: '', genre: '' })
  }

  return (
    <section className="form-section">
      <h2 className="section-title">Yangi kitob qo'shish</h2>
      <form className="add-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <input id="title" className="input" placeholder="Kitob nomi" value={form.title} onChange={handleChange} required />
          <input id="author" className="input" placeholder="Muallif" value={form.author} onChange={handleChange} required />
        </div>
        <div className="form-row">
          <input id="year" type="number" className="input" placeholder="Yil" value={form.year} onChange={handleChange} required />
          <input id="genre" className="input" placeholder="Janr" value={form.genre} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn-add">+ Qo'shish</button>
      </form>
    </section>
  )
}

export default AddForm