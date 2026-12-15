function Header() {
  const nama = 'Muhammad Sabriannov'
  const tagline = 'Mahasiswa Sistem Informasi yang sedang belajar React'
  const foto = '/foto.jpg' 

  return (
    <header className="header">
      {foto ? (
        <img className="foto" src={foto} alt={`Foto ${nama}`} />
      ) : (
        <div className="foto" role="img" aria-label="Foto belum tersedia">
          {nama.charAt(0)}
        </div>
      )}
      <div>
        <h1>{nama}</h1>
        <p>{tagline}</p>
      </div>
    </header>
  )
}

export default Header