function Projects() {
  const projects = [
    {
      id: 1,
      judul: 'Aplikasi To-Do List',
      deskripsi: 'Mencatat, menandai, dan menghapus tugas harian.',
      teknologi: 'React',
      selesai: true,
    },
    {
      id: 2,
      judul: 'Website Portofolio',
      deskripsi: 'Halaman pribadi yang menampilkan profil dan karya.',
      teknologi: 'HTML, CSS',
      selesai: true,
    },
    {
      id: 3,
      judul: 'Sistem Informasi Perpustakaan',
      deskripsi: 'Mengelola data buku dan peminjaman untuk tugas kuliah.',
      teknologi: 'SQL, JavaScript',
      selesai: false,
    },
  ]

  return (
    <section className="section">
      <h2>Proyek</h2>
      <div className="projects">
        {projects.map((project) => (
          <article className="card" key={project.id}>
            <h3>{project.judul}</h3>
            <p>{project.deskripsi}</p>
            <small>{project.teknologi}</small>
            <span className={project.selesai ? 'badge selesai' : 'badge proses'}>
              {project.selesai ? 'Selesai' : 'Dalam pengerjaan'}
            </span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects