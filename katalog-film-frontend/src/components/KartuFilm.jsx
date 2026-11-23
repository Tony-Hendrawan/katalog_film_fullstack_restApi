function KartuFilm({ film, onEdit, onHapus }) {
  return (
    <article className="card h-100 bg-dark text-white border-secondary shadow-sm movie-card">
      {/* Visual Placeholder Poster */}
      <div
        className="d-flex flex-column align-items-center justify-content-center text-center p-3"
        style={{
          height: '170px',
          background: 'linear-gradient(145deg, #1f2227, #2c3036)',
          borderBottom: '1px solid #495057',
        }}
      >
        <span style={{ fontSize: '3rem', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.4))' }}>
          🎬
        </span>
        <span className="badge bg-secondary mt-2 px-2 py-1 text-uppercase" style={{ fontSize: '0.75rem' }}>
          {film.genre}
        </span>
      </div>

      <div className="card-body d-flex flex-column p-3">
        <h5 className="card-title text-truncate fw-bold mb-2" title={film.judul}>
          {film.judul}
        </h5>
        
        <p className="card-text small text-secondary mb-1">
          <strong className="text-light">Sutradara:</strong> {film.sutradara}
        </p>
        <p className="card-text small text-secondary mb-2">
          <strong className="text-light">Tahun:</strong> {film.tahun}
        </p>

        <div className="d-flex align-items-center justify-content-between mb-3 mt-auto">
          <span className="badge bg-warning text-dark fw-bold px-2 py-1">
            ⭐ {film.rating} / 10
          </span>
          <span className="badge bg-dark border border-secondary text-secondary">
            HD
          </span>
        </div>

        <div className="d-flex gap-2 pt-2 border-top border-secondary">
          <button
            type="button"
            onClick={() => onEdit(film)}
            className="btn btn-sm btn-outline-warning w-50 fw-semibold"
          >
            ✏️ Edit
          </button>
          <button
            type="button"
            onClick={() => onHapus(film.id)}
            className="btn btn-sm btn-outline-danger w-50 fw-semibold"
          >
            🗑️ Hapus
          </button>
        </div>
      </div>
    </article>
  )
}

export default KartuFilm
