function Header() {
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary">
        <div className="container">
          <a className="navbar-brand fw-bold text-white fs-4" href="#!">
            🎬 MovieWeb
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="menu">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <a className="nav-link active" href="#!">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#!">
                  Movies
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#!">
                  TV Shows
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#!">
                  Genres
                </a>
              </li>
            </ul>
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link" href="#!">
                  Login
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#!">
                  Sign Up
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#!">
                  Profile
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
