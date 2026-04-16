import { useState } from "react"
import Sidebar from "./components/Sidebar"
import Navbar from "./components/Navbar"
import Dashboard from "./pages/Dashboard"
import ServicePackage from "./pages/ServicePackage"
import "./App.css"

function App() {
  // Ini buat ngecek sidebar lagi kebuka apa kagak
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Ini buat nyimpen menu mana yang lagi aktif
  const [activeMenu, setActiveMenu] = useState("/project")

  // Ini buat mode gelap terang
  const [darkMode, setDarkMode] = useState(false)

  // Ini function buat buka tutup sidebar
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  // Ini function buat ganti mode gelap/terang
  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Ini buat ganti menu yang lagi dipilih
  const handleMenuClick = (path) => {
    setActiveMenu(path)
  }

  return (
    <div className={`app-layout ${darkMode ? "dark-mode" : ""}`}>
      {/* Ini sidebar yang di kiri */}
      <Sidebar
        isOpen={sidebarOpen}
        activeMenu={activeMenu}
        onMenuClick={handleMenuClick}
      />

      {/* Ini area utama, isinya navbar sama kontennya */}
      <div
        className="main-area"
        style={{ marginLeft: sidebarOpen ? "230px" : "64px" }}
      >
        <Navbar
          onToggleSidebar={toggleSidebar}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
        />

        <main className="main-content">
          {/* Ini buat nentuin halaman mana yang ditampilin */}
          {activeMenu === "/services-package"
            ? <ServicePackage />
            : <Dashboard activeMenu={activeMenu} />
          }
        </main>
      </div>
    </div>
  )
}

export default App
