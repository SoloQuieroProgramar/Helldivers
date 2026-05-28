import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../../context/AuthContext'
import styles from './Menu.module.scss'

const NAV_ITEMS = [
  { path: '/arsenal', label: 'ARSENAL', icon: '⚔' },
  { path: '/map', label: 'MAPA DE OPERACIONES', icon: '◈' },
  { path: '/resources', label: 'MUESTRAS Y RECURSOS', icon: '◆' },
]

export default function Menu() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <>
      <button className={styles.hamburger} onClick={() => setOpen((v) => !v)}>
        <span className={open ? styles.barOpen : styles.bar} />
        <span className={open ? styles.barOpen : styles.bar} />
        <span className={open ? styles.barOpen : styles.bar} />
      </button>

      {open && <div className={styles.overlay} onClick={() => setOpen(false)} />}

      <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
        <div className={styles.brand}>
          <span className={styles.brandTitle}>HELLDIVERS</span>
          <span className={styles.brandSub}>II</span>
        </div>

        <ul className={styles.navList}>
          {NAV_ITEMS.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.active : ''}`
                }
                onClick={() => setOpen(false)}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span className={styles.navLabel}>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className={styles.userArea}>
          <div className={styles.userInfo}>
            <span className={styles.userLabel}>OPERATIVO</span>
            <span className={styles.userName}>
              {user?.displayName || user?.email}
            </span>
          </div>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            SALIR
          </button>
        </div>
      </nav>
    </>
  )
}
