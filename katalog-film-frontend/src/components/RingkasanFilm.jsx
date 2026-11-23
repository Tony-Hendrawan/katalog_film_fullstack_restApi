function RingkasanFilm({ jumlah }) {
  return (
    <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 pb-2 border-bottom border-secondary">
      <div>
        <h1 className="h2 fw-bold mb-1">Welcome to Streaming Movie Web</h1>
        <p className="text-secondary mb-0">Platform streaming film dan manajemen katalog terbaik.</p>
      </div>
      <div>
        <span className="badge bg-danger fs-6 px-3 py-2 shadow-sm">
          Total: {jumlah} Film Tersedia
        </span>
      </div>
    </div>
  )
}

export default RingkasanFilm
