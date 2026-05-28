import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import styles from './Login.module.scss'

export default function Login() {
  const [tab, setTab] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { login, register } = useAuth()
  const navigate = useNavigate()

  const handleLogin = async () => {
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/arsenal')
    } catch {
      setError('CREDENCIALES INVÁLIDAS')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async () => {
    setError('')
    if (password !== confirm) {
      setError('LAS CLAVES NO COINCIDEN')
      return
    }
    setLoading(true)
    try {
      await register(email, password, name)
      navigate('/arsenal')
    } catch {
      setError('ERROR AL REGISTRAR OPERATIVO')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.scanlines} />
      <div className={styles.cornerTL} />
      <div className={styles.cornerTR} />
      <div className={styles.cornerBL} />
      <div className={styles.cornerBR} />
      <p className={styles.statusBar}>▶ SUPER EARTH STRATEGIC TERMINAL ◀</p>
      <p className={styles.rankingBar}>CLASSIFICATION: HELLDIVERS DIVISION — SEC. CLEARANCE REQ.</p>

      <div className={styles.container}>
        <div className={styles.logoArea}>
          <h1 className={styles.logoTitle}>HELLDIVERS</h1>
          <span className={styles.logoSub}>II</span>
          <div className={styles.divider}>
            <div className={styles.dividerLine} />
            <div className={styles.dividerDiamond} />
            <div className={styles.dividerLine} />
          </div>
        </div>

        <div className={styles.panel}>
          <div className={styles.tabBar}>
            <button
              className={`${styles.tab} ${tab === 'login' ? styles.active : ''}`}
              onClick={() => setTab('login')}
            >
              ACCESO
            </button>
            <button
              className={`${styles.tab} ${tab === 'register' ? styles.active : ''}`}
              onClick={() => setTab('register')}
            >
              REGISTRO
            </button>
          </div>

          <div className={styles.formBody}>
            {error && <p className={styles.errorMsg}>⚠ {error}</p>}

            {tab === 'login' ? (
              <>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>▸ ID DE HELLDIVER</label>
                  <div className={styles.fieldWrap}>
                    <input
                      className={styles.fieldInput}
                      type="email"
                      placeholder="helldiver@superearth.gov"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>▸ CLAVE DE ACCESO</label>
                  <div className={styles.fieldWrap}>
                    <input
                      className={styles.fieldInput}
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>
                <button className={styles.btnSubmit} onClick={handleLogin} disabled={loading}>
                  {loading ? 'VERIFICANDO...' : 'INGRESAR'}
                </button>
              </>
            ) : (
              <>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>▸ NOMBRE DE OPERATIVO</label>
                  <div className={styles.fieldWrap}>
                    <input
                      className={styles.fieldInput}
                      type="text"
                      placeholder="SGT. EXAMPLE"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>▸ ID DE HELLDIVER</label>
                  <div className={styles.fieldWrap}>
                    <input
                      className={styles.fieldInput}
                      type="email"
                      placeholder="helldiver@superearth.gov"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>▸ CLAVE DE ACCESO</label>
                  <div className={styles.fieldWrap}>
                    <input
                      className={styles.fieldInput}
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>▸ CONFIRMAR CLAVE</label>
                  <div className={styles.fieldWrap}>
                    <input
                      className={styles.fieldInput}
                      type="password"
                      placeholder="••••••••"
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                    />
                  </div>
                </div>
                <button className={styles.btnSubmit} onClick={handleRegister} disabled={loading}>
                  {loading ? 'RECLUTANDO...' : 'RECLUTAR'}
                </button>
                <p className={styles.terms}>
                  AL REGISTRARTE JURAS LEALTAD A SUPER EARTH Y SUS PRINCIPIOS DEMOCRÁTICOS
                </p>
              </>
            )}

            <div className={styles.bottomInfo}>
              <span className={styles.infoCode}>HD2-TERM v2.1.0</span>
              <span className={styles.infoStatus}>
                <span className={styles.dot} />
                SERVIDOR ACTIVO
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
