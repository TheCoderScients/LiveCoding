import { LuUsers } from "react-icons/lu"
import { CiFolderOn } from "react-icons/ci"
import { FaQuestion, FaRegNewspaper } from "react-icons/fa"
import { MdOutlineDashboard, MdOutlineMiscellaneousServices } from "react-icons/md"
import { IoChevronDown } from "react-icons/io5"
import logoSagara from "../assets/logo.jpg"
import "./Sidebar.css"

// Ini buat data menu, icon sama labelnya ditaro di array biar rapi aja
const menuItems = [
  { icon: <MdOutlineDashboard />, label: "Dashboard",   path: "/dashboard" },
  { icon: <CiFolderOn />,     label: "Project",     path: "/project",     hasArrow: true },
  { icon: <MdOutlineMiscellaneousServices />, label: "Services", path: "/services-package", hasArrow: true },
  { icon: <LuUsers />,        label: "Partner",     path: "/partner" },
  { icon: <FaQuestion />,     label: "FAQ",         path: "/faq" },
  { icon: <FaRegNewspaper />, label: "Testimonial", path: "/testimonial" },
  { icon: <LuUsers />,        label: "Team Member", path: "/team-member" },
  { icon: <LuUsers />,        label: "User",        path: "/user" },
]

function Sidebar({ isOpen, activeMenu, onMenuClick }) {
  return (
    <aside className={`sidebar ${isOpen ? "open" : "closed"}`}>

      {/* Ini buat logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">
            <img src={logoSagara} alt="Sagara Tech" />
        </div>
        {isOpen && (
          <div className="logo-text">
            <span className="logo-title">SAGARA</span>
            <span className="logo-subtitle">TECH</span>
          </div>
        )}
      </div>

      {/* Tulisan "MENU" doang sih */}
      {isOpen && <span className="sidebar-label">MENU</span>}

      {/* Ini buat daftar menu yang di-loop dari array tadi */}
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.path}
            className={`sidebar-item ${activeMenu === item.path ? "active" : ""}`}
            onClick={() => onMenuClick(item.path)}
            title={item.label}
          >
            <span className="sidebar-icon">{item.icon}</span>
            {isOpen && <span className="sidebar-text">{item.label}</span>}
            {/* Panah ke bawah buat menu yang punya submenu */}
            {isOpen && item.hasArrow && <IoChevronDown className="sidebar-arrow" />}
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
