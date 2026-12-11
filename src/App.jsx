import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  CalendarDays,
  Clock3,
  Eye,
  EyeOff,
  GraduationCap,
  LayoutDashboard,
  LockKeyhole,
  Printer,
  Search,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import './App.css'

const subjects = [
  { name: 'Mathematics', grade: '95', units: 3 },
  { name: 'English', grade: '92', units: 3 },
  { name: 'Science', grade: '98', units: 3 },
]

function App() {
  const [query, setQuery] = useState('')
  const [openMenu, setOpenMenu] = useState(null)
  const [notice, setNotice] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [currentPage, setCurrentPage] = useState('dashboard')

  useEffect(() => {
    if (!notice) return undefined

    const timeoutId = window.setTimeout(() => setNotice(''), 3500)
    return () => window.clearTimeout(timeoutId)
  }, [notice])

  const filteredSubjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return subjects.filter((subject) =>
      subject.name.toLowerCase().includes(normalizedQuery),
    )
  }, [query])

  const totalUnits = subjects.reduce((total, subject) => total + subject.units, 0)

  const downloadGrades = () => {
    const rows = [
      ['Subject', 'Grade'],
      ...subjects.map(({ name, grade }) => [name, grade]),
    ]
    const csv = rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\r\n')
    const file = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = 'my-grades.csv'
    document.body.append(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    setNotice('Grades downloaded as a CSV file.')
  }

  const toggleMenu = (menu) => {
    setOpenMenu((currentMenu) => currentMenu === menu ? null : menu)
  }

  const handleLogin = (event) => {
    event.preventDefault()
    setCurrentPage('dashboard')
    setIsLoggedIn(true)
    setNotice('')
  }

  const navigateTo = (page) => {
    setCurrentPage(page)
    setOpenMenu(null)
    setNotice('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!isLoggedIn) {
    return (
      <main className="login-page">
        <section className="login-showcase">
          <a className="login-brand" href="#login" aria-label="Campus Student Portal">
            <span className="login-brand-mark"><GraduationCap size={23} /></span>
            <span><strong>Campus</strong><small>STUDENT PORTAL</small></span>
          </a>
          <div className="showcase-content">
            <span className="showcase-label"><span /> YOUR ACADEMIC JOURNEY</span>
            <h1>Everything you need to stay on track.</h1>
            <p>Access your academic information and keep your progress in view, all in one place.</p>
            <div className="showcase-card">
              <span className="showcase-card-icon"><BookOpen size={19} /></span>
              <div><strong>Your grades, clearly organized.</strong><span>Review subjects, units, and grade updates.</span></div>
              <span className="showcase-card-arrow">↗</span>
            </div>
          </div>
          <div className="showcase-decoration decoration-one" />
          <div className="showcase-decoration decoration-two" />
          <span className="showcase-footer">CAMPUS STUDENT PORTAL <span>·</span> ACADEMIC SERVICES</span>
        </section>

        <section className="login-side">
          <div className="login-form-wrap">
            <div className="login-mobile-brand">
              <span className="login-brand-mark"><GraduationCap size={22} /></span>
              <span><strong>Campus</strong><small>STUDENT PORTAL</small></span>
            </div>
            <div className="login-heading">
              <span className="login-greeting">WELCOME BACK</span>
              <h2>Sign in to your portal</h2>
              <p>Enter your student credentials to continue.</p>
            </div>
            <form className="login-form" onSubmit={handleLogin}>
              <label className="login-label" htmlFor="student-identifier">Student ID or email</label>
              <div className="login-input-wrap">
                <UserRound size={17} aria-hidden="true" />
                <input
                  id="student-identifier"
                  name="identifier"
                  type="text"
                  placeholder="Enter your student ID or email"
                  autoComplete="username"
                  required
                />
              </div>

              <div className="password-label-row">
                <label className="login-label" htmlFor="student-password">Password</label>
                <button className="forgot-password" type="button" onClick={() => setNotice('Please contact your school administrator for password assistance.')}>Forgot password?</button>
              </div>
              <div className="login-input-wrap">
                <LockKeyhole size={17} aria-hidden="true" />
                <input
                  id="student-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />
                <button
                  className="password-toggle"
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              <label className="remember-option">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>

              <button className="login-submit" type="submit">Sign in <span>→</span></button>
            </form>
            <div className="login-prototype-note"><ShieldCheck size={15} /><span>Student portal access</span></div>
            <p className="login-prototype-caption">UI prototype only. Sign-in does not verify credentials.</p>
          </div>
          <footer className="login-footer"><span>© 2026 Campus Student Portal</span><span>Need help? Contact your academic office.</span></footer>
          {notice && <div className="toast-message login-toast" role="status">{notice}</div>}
        </section>
      </main>
    )
  }

  return (
    <div className="portal">
      <header className="topbar">
        <a className="brand" href="#dashboard" aria-label="Campus Student Portal home" onClick={(event) => {
          event.preventDefault()
          navigateTo('dashboard')
        }}>
          <span className="brand-mark"><GraduationCap size={21} strokeWidth={2.2} /></span>
          <span className="brand-copy">
            <strong>Campus</strong>
            <span>STUDENT PORTAL</span>
          </span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a href="#dashboard" onClick={(event) => {
            event.preventDefault()
            navigateTo('dashboard')
          }} className={currentPage === 'dashboard' ? 'active' : undefined} aria-current={currentPage === 'dashboard' ? 'page' : undefined}><LayoutDashboard size={17} />Dashboard</a>
          <a href="#grades" onClick={(event) => {
            event.preventDefault()
            navigateTo('grades')
          }} className={currentPage === 'grades' ? 'active' : undefined} aria-current={currentPage === 'grades' ? 'page' : undefined}><BookOpen size={17} />My Grades</a>
        </nav>

        <div className="topbar-actions">
          <button className="icon-button notification-button" type="button" aria-label="Notifications" aria-expanded={openMenu === 'notifications'} aria-controls="header-popover" onClick={() => toggleMenu('notifications')}>
            <Bell size={19} />
            <span className="notification-dot" />
          </button>
          <span className="topbar-divider" />
          <button className="profile-link" type="button" aria-expanded={openMenu === 'profile'} aria-controls="header-popover" onClick={() => toggleMenu('profile')}>
            <span className="profile-avatar"><UserRound size={17} /></span>
            <span className="profile-label">My profile</span>
          </button>
          {openMenu && (
            <section className="header-popover" id="header-popover" aria-live="polite">
              <div className="popover-heading">
                <strong>{openMenu === 'profile' ? 'Student profile' : 'Notifications'}</strong>
                <button className="popover-close" type="button" onClick={() => setOpenMenu(null)} aria-label="Close panel">×</button>
              </div>
              {openMenu === 'profile' ? (
                <div className="popover-content">
                  <span className="popover-avatar"><UserRound size={20} /></span>
                  <div><strong>Student Name</strong><span>Student details not provided</span></div>
                  <p>Your profile information is shown as a placeholder in this UI prototype.</p>
                  <button className="sign-out-button" type="button" onClick={() => {
                    setIsLoggedIn(false)
                    setOpenMenu(null)
                  }}>Sign out</button>
                </div>
              ) : (
                <div className="notification-empty">
                  <span className="notification-empty-icon"><Bell size={17} /></span>
                  <strong>You’re all caught up</strong>
                  <span>No new notifications.</span>
                </div>
              )}
            </section>
          )}
        </div>
      </header>

      <main id={currentPage} className="page-content">
        {currentPage === 'dashboard' ? (
          <div className="dashboard-page">
            <div className="page-heading dashboard-heading">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" />STUDENT PORTAL</div>
                <h1>Welcome back, <span className="dashboard-name">Student</span><span className="heading-period">.</span></h1>
                <p className="page-subtitle">Your academic overview at a glance.</p>
              </div>
              <span className="dashboard-term"><CalendarDays size={16} /> Current term <strong>Not provided</strong></span>
            </div>

            <section className="student-card dashboard-student-card" aria-label="Student information">
              <div className="student-intro">
                <span className="student-avatar"><UserRound size={22} /></span>
                <div>
                  <h2>Student Name</h2>
                  <p>Student profile details have not been provided.</p>
                </div>
              </div>
              <button className="dashboard-profile-button" type="button" onClick={() => toggleMenu('profile')}>
                <UserRound size={15} /> View profile
              </button>
            </section>

            <section className="summary-grid dashboard-summary" aria-label="Academic overview">
              <article className="summary-card">
                <span className="summary-icon icon-blue"><BookOpen size={19} /></span>
                <div className="summary-copy"><span>Total subjects</span><strong>{String(subjects.length).padStart(2, '0')}</strong><small>Sample subjects</small></div>
                <span className="summary-accent accent-blue" />
              </article>
              <article className="summary-card">
                <span className="summary-icon icon-violet"><GraduationCap size={20} /></span>
                <div className="summary-copy"><span>Total units</span><strong>{String(totalUnits).padStart(2, '0')}</strong><small>Across all subjects</small></div>
                <span className="summary-accent accent-violet" />
              </article>
              <article className="summary-card">
                <span className="summary-icon icon-amber"><Clock3 size={19} /></span>
                <div className="summary-copy"><span>Grades</span><strong className="status-pending">Available</strong><small>3 sample grades</small></div>
                <span className="summary-accent accent-amber" />
              </article>
            </section>

            <section className="dashboard-grade-card" aria-labelledby="dashboard-grade-title">
              <div className="dashboard-grade-icon"><BookOpen size={21} /></div>
              <div className="dashboard-grade-copy">
                <span className="section-kicker">ACADEMIC RECORD</span>
                <h2 id="dashboard-grade-title">Ready to check your grades?</h2>
                <p>Open My Grades to view subjects, units, and official grade status.</p>
              </div>
              <button className="button button-primary dashboard-view-button" type="button" onClick={() => navigateTo('grades')}>
                View my grades <ArrowRight size={16} />
              </button>
            </section>
            <div className="dashboard-notice"><ShieldCheck size={16} /><span>Your official grades will appear in My Grades once they are released.</span></div>
          </div>
        ) : (
          <>
            <div className="page-heading grades-page-heading">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" />STUDENT ACADEMICS</div>
                <h1>My Grades<span className="heading-period">.</span></h1>
                <p className="page-subtitle">A clear view of your academic progress and subject grades.</p>
              </div>
              <button className="button button-outline back-button" type="button" onClick={() => navigateTo('dashboard')}>
                <ArrowLeft size={16} /> Back to Dashboard
              </button>
            </div>
            <section className="grades-panel" aria-labelledby="grades-title">
          <div className="panel-heading">
            <div>
              <div className="section-kicker">ACADEMIC RECORD</div>
              <h2 id="grades-title">Subject grades</h2>
              <p>Sample grades for this activity.</p>
            </div>
            <div className="panel-actions">
              <button className="button button-outline" type="button" onClick={() => window.print()}><Printer size={16} />Print grades</button>
              <button className="button button-primary" type="button" onClick={downloadGrades}><ArrowDownToLine size={16} />Download grades</button>
            </div>
          </div>

          <div className="filter-bar">
            <label className="search-field">
              <Search size={17} aria-hidden="true" />
              <span className="sr-only">Search subject</span>
              <input
                type="search"
                placeholder="Search subject or code..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              {query && (
                <button className="clear-search" type="button" onClick={() => setQuery('')} aria-label="Clear search">
                  ×
                </button>
              )}
            </label>
            <div className="classmate-challenge">
              <strong>Classmate challenge</strong>
              <span>Can you find the grade for Science?</span>
            </div>
          </div>

          <div className="table-scroll">
            <table className="grades-table">
              <thead>
                <tr>
                  <th scope="col">Subject</th>
                  <th scope="col">Grade</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubjects.map((subject) => (
                  <tr key={subject.name}>
                    <td className="subject-name">{subject.name}</td>
                    <td><span className="sample-grade">{subject.grade}</span></td>
                  </tr>
                ))}
                {filteredSubjects.length === 0 && (
                  <tr>
                    <td className="empty-state" colSpan="2">
                      <Search size={18} />
                      <span>No subjects match your search.</span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="table-footnote"><span className="footnote-mark">i</span> These grades are examples for the activity, not official student records.</div>
            </section>
          </>
        )}

        <footer className="page-footer">
          <span>Campus Student Portal <span className="footer-separator">·</span> My Grades</span>
          <span>Need help? Contact your academic office.</span>
        </footer>
      </main>
      {notice && <div className="toast-message" role="status">{notice}</div>}
    </div>
  )
}

export default App
