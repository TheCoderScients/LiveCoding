import { useState } from "react"
import "./ServicePackage.css"

// Ini data dummy buat tabel, nanti bisa diganti dari API
const dummyData = [
  {
    id: 1,
    serviceContent: "Creative Project",
    coverImage: "🎨",
    slug: "user-experience-design-package",
    judul: "User Experience Design",
    deskripsi: "Strategic UX design focused on usability, accessibility, and seamless digital interactions across platforms.",
    packages: [
      { nama: "User Research", desc: "User interviews, persona development, and..." },
      { nama: "User Journey Mapping", desc: "End-to-end journey visualization to identify..." },
    ],
    displayOrder: 1,
    featured: true,
  },
  {
    id: 2,
    serviceContent: "Creative Project",
    coverImage: "🖥️",
    slug: "user-interface-design-package",
    judul: "User Interface Design",
    deskripsi: "Modern, visually engaging interface design tailored for performance, branding, and responsiveness.",
    packages: [
      { nama: "Responsive Layout Design", desc: "Adaptive layouts for mobile, tablet, and..." },
      { nama: "Design System Creation", desc: "Reusable components and consistent visual guidelines..." },
    ],
    displayOrder: 2,
    featured: true,
  },
  {
    id: 3,
    serviceContent: "Creative Project",
    coverImage: "✏️",
    slug: "creative-design-package",
    judul: "Creative Design",
    deskripsi: "Innovative visual and digital design solutions that strengthen brand identity and elevate product perception.",
    packages: [
      { nama: "Brand Visual Development", desc: "Visual identity refinement aligned with business..." },
      { nama: "3D & Motion Design", desc: "Advanced visual assets for immersive digital..." },
    ],
    displayOrder: 3,
    featured: true,
  },
]

function ServicePackage() {
  // Ini buat nyimpen value search
  const [search, setSearch] = useState("")

  // Ini buat berapa baris yang ditampilin
  const [rowsPerPage, setRowsPerPage] = useState(10)

  // Filter data berdasarkan search
  const filteredData = dummyData.filter((item) =>
    item.judul.toLowerCase().includes(search.toLowerCase()) ||
    item.slug.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="service-package">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span className="breadcrumb-home">Beranda</span>
        <span className="breadcrumb-sep"> &gt; </span>
        <span className="breadcrumb-current">Service Package</span>
      </div>

      {/* Header sama tombol create */}
      <div className="sp-header">
        <h1 className="page-title">Service Package</h1>
        <button className="btn-create">+ Create Service Package</button>
      </div>

      {/* Area pencarian */}
      <div className="sp-controls">
        <div className="sp-search">
          <label>Pencarian</label>
          <input
            type="text"
            placeholder="Cari service package..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="sp-actions">
          <div className="sp-rows">
            <span>Lihat</span>
            <select value={rowsPerPage} onChange={(e) => setRowsPerPage(e.target.value)}>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span>baris</span>
          </div>
          <button className="btn-reset" onClick={() => setSearch("")}>Reset</button>
          <button className="btn-cari">Cari</button>
        </div>
      </div>

      {/* Tabel datanya */}
      <div className="sp-table-wrapper">
        <table className="sp-table">
          <thead>
            <tr>
              <th>Service Content</th>
              <th>Cover Image URL</th>
              <th>Slug</th>
              <th>Judul</th>
              <th>Deskripsi</th>
              <th>Packages</th>
              <th>Display Order</th>
              <th>Featured</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr key={item.id}>
                <td>{item.serviceContent}</td>
                <td>
                  <span className="cover-emoji">{item.coverImage}</span>
                </td>
                <td className="td-slug">{item.slug}</td>
                <td>{item.judul}</td>
                <td className="td-desc">{item.deskripsi}</td>
                <td className="td-packages">
                  {item.packages.map((pkg, i) => (
                    <div key={i} className="package-item">
                      <strong>{pkg.nama}</strong>
                      <span>{pkg.desc}</span>
                    </div>
                  ))}
                </td>
                <td className="td-center">{item.displayOrder}</td>
                <td className="td-center">
                  <span className="badge-yes">Ya</span>
                </td>
                <td className="td-aksi">
                  <button className="btn-detail">Detail</button>
                  <button className="btn-edit">Edit</button>
                  <button className="btn-hapus">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ServicePackage
