import { IoSunnyOutline, IoMoonOutline } from "react-icons/io5"
import { IoMdNotificationsOutline } from "react-icons/io"
import { FaGripLinesVertical } from "react-icons/fa"
import "./Navbar.css"

function Navbar({ onToggleSidebar, darkMode, onToggleDarkMode }) {
    return (
        <header className="navbar">
            {/* Ini buat tombol kiri yang toggle */}
            <button className="navbar-toggle" onClick={onToggleSidebar}>
                <FaGripLinesVertical />
            </button>

            {/* Ini buat tombol kanan yang actions */}
            <div className="navbar-actions">
                {/* Tombol mode ireng/terang, iconnya ganti otomatis */}
                <button className="navbar-btn" title="Dark Mode" onClick={onToggleDarkMode}>
                    {darkMode ? <IoMoonOutline /> : <IoSunnyOutline />}
                </button>

                {/* Tombol notifikasi aja */}
                <button className="navbar-btn" title="Notifications">
                    <IoMdNotificationsOutline />
                </button>

                {/* Ini buat profile */}
                <div className="navbar-profile">
                    <div className="avatar-placeholder">A</div>
                    <span className="profile-name">Admin</span>
                    <span className="profile-arrow">▾</span>
                </div>
            </div>
        </header>
    )
}

export default Navbar