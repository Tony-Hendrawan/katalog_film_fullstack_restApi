function FormTambahFilm({ film, isEdit, onInputChange, onTambah, onBatal }) {
  const genres = ['Drama', 'Action', 'Comedy', 'Horror', 'Sci-Fi', 'Romance', 'Animation', 'Crime']

  return (
    <div className="card bg-dark text-white border-secondary mb-4 shadow-sm">
      <div className="card-header bg-dark border-secondary d-flex justify-content-between align-items-center py-3">
        <h3 className="h5 fw-bold mb-0">
          {isEdit ? '✏️ Ubah Data Film' : '➕ Tambah Film Baru ke Katalog'}
        </h3>
        {isEdit && (
          <span className="badge bg-warning text-dark">Mode Edit</span>
        )}
      </div>

      <div className="card-body p-4">
        <form onSubmit={onTambah}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label text-light small fw-semibold">Judul Film</label>
              <input
                type="text"
                name="judul"
                value={film.judul}
                onChange={onInputChange}
                className="form-control bg-dark text-white border-secondary"
                placeholder="Contoh: Interstellar"
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label text-light small fw-semibold">Sutradara</label>
              <input
                type="text"
                name="sutradara"
                value={film.sutradara}
                onChange={onInputChange}
                className="form-control bg-dark text-white border-secondary"
                placeholder="Contoh: Christopher Nolan"
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label text-light small fw-semibold">Tahun Rilis</label>
              <input
                type="number"
                name="tahun"
                value={film.tahun}
                onChange={onInputChange}
                className="form-control bg-dark text-white border-secondary"
                placeholder="Contoh: 2014"
                min="1888"
                max="2030"
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label text-light small fw-semibold">Genre</label>
              <select
                name="genre"
                value={film.genre || 'Drama'}
                onChange={onInputChange}
                className="form-select bg-dark text-white border-secondary"
              >
                {genres.map((g) => (
                  <option key={g} value={g} className="bg-dark text-white">
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label text-light small fw-semibold">Rating (0 - 10)</label>
              <input
                type="number"
                name="rating"
                value={film.rating}
                onChange={onInputChange}
                step="0.1"
                min="0"
                max="10"
                className="form-control bg-dark text-white border-secondary"
                placeholder="Contoh: 8.7"
                required
              />
            </div>

            <div className="col-12 d-flex gap-2 pt-2">
              <button
                type="submit"
                className={`btn ${isEdit ? 'btn-success' : 'btn-danger'} px-4 py-2 fw-semibold shadow-sm`}
              >
                {isEdit ? '💾 Simpan Perubahan' : '🎬 Tambah Film'}
              </button>
              {isEdit && (
                <button
                  type="button"
                  onClick={onBatal}
                  className="btn btn-outline-secondary px-4 py-2 fw-semibold"
                >
                  Batal
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default FormTambahFilm
