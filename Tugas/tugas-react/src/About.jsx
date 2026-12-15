function About() {
  const bio =
    'Saya mahasiswa Sistem Informasi yang tertarik pada pengembangan web dan pengelolaan data. Saat ini saya sedang mendalami React untuk membuat tampilan web yang rapi dan mudah digunakan.'
  const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'SQL', 'Git']
  const terbukaMagang = true

  return (
    <section className="section">
      <h2>Tentang Saya</h2>
      <p>{bio}</p>

      {terbukaMagang && <p className="status">Terbuka untuk kesempatan magang</p>}

      <h3>Skills ({skills.length})</h3>
      <ul className="skills">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  )
}

export default About