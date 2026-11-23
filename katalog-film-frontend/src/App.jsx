import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import RingkasanFilm from './components/RingkasanFilm.jsx'
import FormTambahFilm from './components/FormTambahFilm.jsx'
import DaftarFilm from './components/DaftarFilm.jsx'

const API_BASE_URL = 'http://localhost:3000/film'

function App() {
  const [daftarFilm, setDaftarFilm] = useState([])
  const [formFilm, setFormFilm] = useState({ judul: '', sutradara: '', tahun: '', genre: 'Drama', rating: '' })
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(false)

  // 1. GET ALL
  const fetchFilms = async () => {
    try {
      setLoading(true)
      const res = await fetch(API_BASE_URL)
      if (!res.ok) throw new Error('Gagal mengambil data dari backend')
      const data = await res.json()
      setDaftarFilm(data)
    } catch (err) {
      console.error('Koneksi backend error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchFilms()
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormFilm({ ...formFilm, [name]: value })
  }

  // 2. CREATE (POST) & UPDATE (PATCH)
  const handleSimpanFilm = async (e) => {
    e.preventDefault()

    if (!formFilm.judul || !formFilm.sutradara || !formFilm.tahun || !formFilm.genre || !formFilm.rating) {
      alert('Harap isi semua field dengan lengkap!')
      return
    }

    const payload = {
      judul: formFilm.judul,
      sutradara: formFilm.sutradara,
      tahun: parseInt(formFilm.tahun),
      genre: formFilm.genre,
      rating: parseFloat(formFilm.rating),
    }

    try {
      if (editId) {
        const res = await fetch(`${API_BASE_URL}/${editId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        const resData = await res.json()
        if (!res.ok) {
          const errMsg = Array.isArray(resData.message) ? resData.message.join('\n') : resData.message
          alert(`Gagal mengubah data:\n${errMsg}`)
          return
        }
        alert('Film berhasil diperbarui!')
        setEditId(null)
      } else {
        const res = await fetch(API_BASE_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        const resData = await res.json()
        if (!res.ok) {
          const errMsg = Array.isArray(resData.message) ? resData.message.join('\n') : resData.message
          alert(`Gagal menambah film:\n${errMsg}`)
          return
        }
        alert('Film berhasil ditambahkan!')
      }

      setFormFilm({ judul: '', sutradara: '', tahun: '', genre: 'Drama', rating: '' })
      fetchFilms()
    } catch (err) {
      alert('Gagal terhubung ke backend NestJS. Pastikan backend sudah running di port 3000!')
    }
  }

  // 3. DELETE
  const handleHapusFilm = async (id) => {
    if (!confirm('Apakah Anda yakin ingin menghapus film ini?')) return

    try {
      const res = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      })
      if (!res.ok) {
        const resData = await res.json()
        alert(`Gagal menghapus: ${resData.message}`)
        return
      }
      alert('Film berhasil dihapus!')
      fetchFilms()
    } catch (err) {
      alert('Gagal menghubungi backend untuk menghapus data.')
    }
  }

  const handlePilihEdit = (film) => {
    setEditId(film.id)
    setFormFilm({
      judul: film.judul,
      sutradara: film.sutradara,
      tahun: film.tahun.toString(),
      genre: film.genre,
      rating: film.rating.toString(),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBatalEdit = () => {
    setEditId(null)
    setFormFilm({ judul: '', sutradara: '', tahun: '', genre: 'Drama', rating: '' })
  }

  return (
    <>
      <Header />
      <main className="container my-4 flex-grow-1">
        <RingkasanFilm jumlah={daftarFilm.length} />
        
        <FormTambahFilm
          film={formFilm}
          isEdit={Boolean(editId)}
          onInputChange={handleInputChange}
          onTambah={handleSimpanFilm}
          onBatal={handleBatalEdit}
        />

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-danger" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-secondary mt-2">Memuat data film dari server...</p>
          </div>
        ) : (
          <DaftarFilm
            daftarFilm={daftarFilm}
            onEdit={handlePilihEdit}
            onHapus={handleHapusFilm}
          />
        )}
      </main>

      <footer className="bg-dark text-white text-center py-3 border-top border-secondary mt-auto">
        <p className="mb-0 text-secondary">2026 - MovieWeb</p>
      </footer>
    </>
  )
}

export default App
