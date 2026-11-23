import KartuFilm from './KartuFilm.jsx'

function DaftarFilm({ daftarFilm, onEdit, onHapus }) {
  if (daftarFilm.length === 0) {
    return (
      <div className="text-center py-5 my-4 bg-dark border border-secondary rounded-3 text-secondary">
        <p className="fs-5 mb-0">Belum ada data film di katalog.</p>
      </div>
    )
  }

  return (
    <section aria-label="Movie list">
      <h2 className="h4 fw-bold mt-4 mb-3 border-start border-4 border-danger ps-2">
        Popular Movies
      </h2>
      <div className="row g-4">
        {daftarFilm.map((film) => (
          <div key={film.id} className="col-xl-3 col-lg-4 col-sm-6">
            <KartuFilm film={film} onEdit={onEdit} onHapus={onHapus} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default DaftarFilm
