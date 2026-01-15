import { MapPin, Phone, Mail, Quote } from 'lucide-react'

const info = [
  { title: 'Localisation', value: 'Hell-Ville, Nosy-Be, DIANA, MADAGASCAR' },
  { title: 'Téléphone', value: '+261 (32) 00 000 00' },
  { title: 'Email', value: 'contact@islandmanager.com' },
]

const testimonials = [
  {
    name: 'Jean Dupont',
    role: 'Architecte',
    text: 'IM Builder a livré un travail exceptionnel, transformant notre vision en réalité avec des solutions innovantes et fiables.',
    image: '/assets/images/testimonial-1.jpg',
  },
  {
    name: 'Claire Fontaine',
    role: 'Entrepreneur',
    text: 'Un service de qualité exceptionnelle et une équipe experte. Mon projet a été terminé avec précision et en temps voulu.',
    image: '/assets/images/testimonial-2.jpg',
  },
  {
    name: 'Marc Leroy',
    role: 'Propriétaire',
    text: 'Des bâtiments solides et durables avec une approche professionnelle. Je recommande vivement IM Builder pour tout projet de construction.',
    image: '/assets/images/testimonial-3.jpg',
  },
]

const faq = [
  {
    q: 'Quelles sont les étapes pour démarrer un projet de construction ?',
    a: 'Nous vous accompagnons depuis la planification jusqu’à la réalisation, en intégrant des solutions adaptées à vos besoins spécifiques.',
  },
  {
    q: 'Quels matériaux utilisez-vous pour garantir la durabilité ?',
    a: 'Nous utilisons des matériaux de haute qualité certifiés pour garantir la durabilité et la sécurité de vos projets.',
  },
  { q: 'Proposez-vous des services de rénovation ?', a: 'Oui, nous proposons des services complets de rénovation pour redonner vie à vos espaces.' },
  {
    q: 'Comment garantir le respect des délais ?',
    a: 'Nous planifions chaque étape avec précision pour garantir le respect des délais convenus.',
  },
  { q: 'Proposez-vous des conceptions personnalisées ?', a: 'Oui, nous offrons des conceptions sur mesure adaptées à vos besoins et à votre style.' },
  { q: 'Offrez-vous un support après construction ?', a: 'Absolument ! Nous fournissons un support complet pour garantir la satisfaction de nos clients.' },
]

function Contact() {
  return (
    <div className="text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white">
        <div className="section-shell py-14 text-center space-y-2 relative">
          <h1 className="title-font text-3xl sm:text-4xl font-black">Contact</h1>
          <hr className="mx-auto w-24 border-white/70" />
          <p>
            <a href="/" className="text-white text-uppercase text-sm">
              Accueil /
            </a>{' '}
            <span className="font-bold text-amber-300">Contact</span>
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="section-shell grid lg:grid-cols-2 gap-10">
          <div className="space-y-4">
            {info.map((item) => (
              <div key={item.title} className="glass-panel rounded-2xl p-5 bg-gradient-to-br from-slate-900 to-slate-950 text-white">
                <h5 className="text-lg font-bold text-amber-300">{item.title}</h5>
                <p className="text-sm text-slate-100">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="glass-panel rounded-2xl p-6 bg-white">
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-800">
                  Votre Nom
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Entrez votre nom"
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-800">
                  Votre Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Entrez votre email"
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-slate-800">
                  Sujet
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="Entrez le sujet"
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-800">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Écrivez votre message"
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center px-5 py-3 rounded-xl font-semibold text-slate-900 shadow-lg shadow-amber-200/60"
                style={{ backgroundColor: '#f8b400' }}
              >
                Envoyer le Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="py-14 bg-slate-50">
        <div className="section-shell text-center">
          <h2 className="title-font text-2xl sm:text-3xl font-bold uppercase mb-8 text-amber-500">Ce Que Disent Nos Clients</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="glass-panel rounded-2xl p-6 bg-white space-y-4">
                <img src={t.image} alt={t.name} className="mx-auto h-24 w-24 rounded-full object-cover" />
                <p className="text-amber-500 text-3xl font-black">
                  <Quote className="inline h-6 w-6" />
                </p>
                <p className="text-slate-700 text-sm">{t.text}</p>
                <div>
                  <h5 className="text-amber-500 font-bold">{t.name}</h5>
                  <p className="text-slate-600 text-sm">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="section-shell">
          <h2 className="title-font text-center text-3xl font-bold mb-8 text-slate-900">Vous Pouvez Demander</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {faq.map((item) => (
              <div key={item.q} className="glass-panel rounded-xl p-5 bg-white">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-slate-900">{item.q}</p>
                  <span className="text-amber-500 text-xl font-bold">+</span>
                </div>
                <p className="text-slate-700 mt-2 text-sm">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
