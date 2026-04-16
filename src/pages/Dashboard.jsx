function Dashboard({ activeMenu }) {
  // Ini buat ambil nama halaman dari path (juga untuk menghilangkan "/" dan capitalize)
  const pageName = activeMenu
    .replace("/", "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())

  return (
    <div className="dashboard">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span className="breadcrumb-home">Beranda</span>
        <span className="breadcrumb-sep"> &gt; </span>
        <span className="breadcrumb-current">{pageName}</span>
      </div>

      {/* Inimah buat judul halaman aja sih */}
      <h1 className="page-title">{pageName}</h1>

      {/* Placeholder supaya tahu gimana-gimananya */}
      <div className="content-card">
        <p>Halaman <strong>{pageName}</strong> — konten belum diisi.</p>
      </div>
    </div>
  )
}

export default Dashboard
