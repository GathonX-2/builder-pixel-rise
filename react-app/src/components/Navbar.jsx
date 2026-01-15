import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, Hammer } from 'lucide-react'

const navItems = [
  { label: 'Accueil', to: '/' },
  { label: 'À propos', to: '/apropos' },
  { label: 'Services', to: '/services' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  const linkClasses = ({ isActive }) =>
    `px-3 py-2 text-sm font-semibold transition duration-200 ${
      isActive
        ? 'text-amber-400'
        : 'text-slate-100 hover:text-white hover:bg-white/5 rounded-lg'
    }`

  return (
    <header className="sticky top-0 z-40">
      <div className="section-shell">
        <div className="mt-4 rounded-2xl border border-white/20 bg-slate-900/80 backdrop-blur shadow-[0_20px_60px_-30px_rgba(15,23,42,0.8)]">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6">
            <Link to="/" className="flex items-center gap-3 text-white font-black tracking-tight title-font">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-slate-900 shadow-lg">
                <Hammer className="h-5 w-5" />
              </span>
              <span className="text-lg uppercase">IM Builder</span>
            </Link>

            <nav className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} className={linkClasses}>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-200 hover:text-amber-400 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400"
              aria-label="Toggle menu"
              onClick={() => setOpen((prev) => !prev)}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur border-b border-slate-800">
          <div className="section-shell px-4 py-3 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-semibold ${
                    isActive ? 'bg-white/10 text-amber-400' : 'text-slate-100 hover:bg-white/5'
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
