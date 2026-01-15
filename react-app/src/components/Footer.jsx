import { Facebook, Instagram, Linkedin, Mail, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

const socials = [
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
]

function Footer() {
  return (
    <footer className="mt-12 bg-gradient-to-b from-slate-900 to-slate-950 text-slate-100">
      <div className="section-shell py-14">
        <div className="grid gap-10 lg:grid-cols-4 md:grid-cols-2">
          <div className="glass-panel p-6 bg-white/5 border-white/10 text-slate-100">
            <div className="flex items-center gap-3 font-black uppercase text-lg title-font">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-slate-900 shadow-lg">
                IM
              </span>
              <span>Builder</span>
            </div>
            <p className="mt-4 text-sm text-slate-300">
              Constructions durables, équipes expertes et accompagnement de bout en bout pour vos projets résidentiels et professionnels.
            </p>
            <div className="mt-4 flex items-center gap-3 text-sm text-slate-200">
              <Phone className="h-4 w-4 text-amber-400" />
              <span>+225 00 00 00 00</span>
            </div>
            <div className="mt-2 flex items-center gap-3 text-sm text-slate-200">
              <Mail className="h-4 w-4 text-amber-400" />
              <span>contact@imbuilder.com</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-amber-400 uppercase tracking-wide">Navigation</h3>
            <div className="mt-4 grid grid-cols-1 gap-2 text-sm">
              <FooterLink to="/">Accueil</FooterLink>
              <FooterLink to="/apropos">À propos</FooterLink>
              <FooterLink to="/services">Services</FooterLink>
              <FooterLink to="/blog">Blog</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-amber-400 uppercase tracking-wide">Suivez-nous</h3>
            <div className="mt-4 flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-slate-100 hover:text-amber-400 hover:border-amber-400 transition"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-xs text-slate-400">
                © {new Date().getFullYear()} IM Builder. Tous droits réservés.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="block rounded-lg px-3 py-2 text-slate-200 hover:text-amber-400 hover:bg-white/5 transition"
    >
      {children}
    </Link>
  )
}

export default Footer
