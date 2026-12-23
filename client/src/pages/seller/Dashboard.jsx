import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Pencil, Trash2 } from 'lucide-react'
import kuLogo from '../../assets/ku-logo.jpg'

const API = `${import.meta.env.VITE_API_URL}/listings`
const CATEGORIES = ['Notes', 'Furniture', 'Electronics', 'Textbooks', 'Bicycles', 'Room Essentials']
const CONDITIONS = ['New', 'Like New', 'Good', 'Fair']
const EMPTY = { title: '', description: '', price: '', category: 'Notes', condition: 'Good', imageUrl: '' }

const card = 'rounded-md border border-[#262630] bg-[#0E0E13]'
const input =
  'w-full rounded-md border border-[#262630] bg-[#16161D] px-3 py-2 text-sm text-[#F3F4F6] focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20'

export default function Dashboard() {
  const [listings, setListings] = useState([])
  const [form, setForm] = useState(EMPTY)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then(setListings)
      .catch(() => setError('Could not load listings'))
  }, [])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function startEdit(item) {
    setEditingId(item._id)
    setForm({
      title: item.title,
      description: item.description,
      price: item.price,
      category: item.category,
      condition: item.condition,
      imageUrl: item.imageUrl || '',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function resetForm() {
    setEditingId(null)
    setForm(EMPTY)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch(editingId ? `${API}/${editingId}` : API, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      const saved = await res.json()
      setListings((current) =>
        editingId
          ? current.map((item) => (item._id === saved._id ? saved : item))
          : [saved, ...current]
      )
      resetForm()
    } catch {
      setError('Could not save the item')
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this item?')) return
    setError('')
    try {
      const res = await fetch(`${API}/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error()
      setListings((current) => current.filter((item) => item._id !== id))
      if (id === editingId) resetForm()
    } catch {
      setError('Could not delete the item')
    }
  }

  return (
    <div className="min-h-screen bg-[#080813] text-[#F3F4F6]">
      <header className="border-b border-[#262630] bg-[#0E0E13]">
        <div className="mx-auto flex max-w-7xl items-center px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <img src={kuLogo} alt="Kathmandu University logo" className="h-8 w-8 rounded-full border border-[#262630] object-cover" />
            <span className="font-serif text-lg font-semibold">KU Marketplace</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="border-b border-[#262630] pb-6">
          <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">Seller Dashboard</h1>
          <p className="mt-1.5 text-sm text-[#9CA3AF]">Add and manage your items.</p>
        </div>

        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

        <div className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
          <form onSubmit={handleSubmit} className={`${card} h-fit space-y-3 p-4`}>
            <h2 className="font-serif text-xl font-semibold">{editingId ? 'Edit item' : 'New item'}</h2>
            <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required className={input} />
            <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required className={input} />
            <input name="price" type="number" min="0" placeholder="Price (Rs.)" value={form.price} onChange={handleChange} required className={input} />
            <input name="imageUrl" type="url" placeholder="Image link (optional)" value={form.imageUrl} onChange={handleChange} className={input} />

            <div className="grid grid-cols-2 gap-2 text-sm">
              {CATEGORIES.map((name) => (
                <label key={name} className="flex items-center gap-2">
                  <input type="radio" name="category" value={name} checked={form.category === name} onChange={handleChange} className="accent-[#3B82F6]" />
                  {name}
                </label>
              ))}
            </div>

            <select name="condition" value={form.condition} onChange={handleChange} className={input}>
              {CONDITIONS.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>

            <button type="submit" className="w-full cursor-pointer rounded-md bg-[#3B82F6] px-4 py-2 text-sm font-medium text-white hover:bg-[#60A5FA]">
              {editingId ? 'Save changes' : 'Add item'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="w-full cursor-pointer rounded-md border border-[#262630] px-4 py-2 text-sm text-[#9CA3AF]">
                Cancel
              </button>
            )}
          </form>

          <section>
            {listings.length === 0 && <p className="text-sm text-[#9CA3AF]">No listings yet.</p>}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {listings.map((item) => (
                <article key={item._id} className={`${card} flex flex-col justify-between p-4`}>
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#9CA3AF]">
                      {item.category} · {item.condition}
                    </span>
                    <h3 className="mt-2 text-sm font-semibold">{item.title}</h3>
                  </div>
                  <div className="mt-4 border-t border-[#262630] pt-3">
                    <span className="font-serif text-lg font-semibold text-[#60A5FA]">
                      Rs. {Number(item.price).toLocaleString('en-US')}
                    </span>
                    <div className="mt-2 flex gap-4 text-xs text-[#9CA3AF]">
                      <button type="button" onClick={() => startEdit(item)} className="flex cursor-pointer items-center gap-1 hover:text-[#60A5FA]">
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                        Edit
                      </button>
                      <button type="button" onClick={() => handleDelete(item._id)} className="flex cursor-pointer items-center gap-1 hover:text-red-400">
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}