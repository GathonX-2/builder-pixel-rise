import { Hammer, Headset, Building2, Play } from 'lucide-react'
import { Link } from 'react-router-dom'

const heroSlides = [
  {
    image: '/assets/images/carousel-1.jpg',
    title: 'Construisez votre avenir avec confiance',
    subtitle: 'Des maisons solides, durables et adaptées à vos besoins.',
  },
  {
    image: '/assets/images/carousel-2.jpg',
    title: 'Bâtissez vos rêves avec excellence',
    subtitle: 'Expertise, qualité et innovation pour des projets qui durent.',
  },
  {
    image: '/assets/images/carousel-3.jpg',
    title: 'Réinventez votre espace de vie',
    subtitle: 'Constructions modernes, fiables et conçues pour durer.',
  },
]

const highlights = [
  { icon: Hammer, title: 'Travailleurs Experts', desc: 'Une équipe qualifiée pour des constructions robustes et soignées.' },
  { icon: Building2, title: 'Travail de Qualité', desc: 'Des bâtiments modernes conçus pour durer et satisfaire vos attentes.' },
  { icon: Headset, title: 'Support 24/7', desc: 'Assistance professionnelle disponible à tout moment pour vos projets.' },
]

const counters = [
  { icon: 'gear', color: 'text-amber-400', bg: 'bg-slate-900', value: 109, label: 'Travailleurs Experts', dark: true },
  { icon: 'building', color: 'text-amber-400', bg: 'bg-slate-900', value: 485, label: 'Clients Satisfaits', dark: true },
  { icon: 'house', color: 'text-slate-900', bg: 'bg-amber-400', value: 789, label: 'Projets Terminés', dark: false },
  { icon: 'cone', color: 'text-slate-900', bg: 'bg-amber-400', value: 890, label: 'Projets en Cours', dark: false },
]

const services = [
  {
    image: '/assets/images/service-1.jpg',
    title: 'Construction de Bâtiments',
    desc: "Nous construisons des bâtiments modernes, solides, et durables en utilisant des matériaux de haute qualité, tout en respectant les normes de construction et vos attentes spécifiques.",
  },
  {
    image: '/assets/images/service-2.jpg',
    title: 'Rénovation de Maison',
    desc: 'Nous offrons des rénovations complètes pour transformer et moderniser vos espaces, en intégrant des solutions personnalisées et durables, adaptées à vos besoins et à votre style.',
  },
  {
    image: '/assets/images/service-3.jpg',
    title: 'Design Architectural',
    desc: 'Nous créons des conceptions architecturales modernes et innovantes, combinant esthétique, fonctionnalité et durabilité, pour donner vie à vos projets avec une vision unique et personnalisée.',
  },
  {
    image: '/assets/images/service-4.jpg',
    title: 'Conception Architecturale',
    desc: 'Nous concevons des plans architecturaux innovants et adaptés, garantissant des structures esthétiques et fonctionnelles pour tous vos projets de construction et de rénovation.',
  },
  {
    image: '/assets/images/service-5.jpg',
    title: 'Solutions d’Ingénierie',
    desc: 'Nous offrons des solutions d’ingénierie et de construction innovantes, assurant la robustesse, l’efficacité et la durabilité pour vos projets résidentiels, commerciaux et industriels.',
  },
  {
    image: '/assets/images/service-6.jpg',
    title: 'Maintenance et Réparation',
    desc: 'Nous proposons des services de maintenance et de réparation pour garantir la durabilité et la performance de vos bâtiments à long terme.',
  },
]

const team = [
  { name: 'Adam Phillips', role: 'CEO & Founder', image: '/assets/images/team-1.jpg' },
  { name: 'Dylan Adams', role: 'Ingénieur Civil', image: '/assets/images/team-2.jpg' },
  { name: 'Jhon Doe', role: 'Designer Intérieur', image: '/assets/images/team-3.jpg' },
  { name: 'Josh Dunn', role: 'Peintre', image: '/assets/images/team-4.jpg' },
]

const faq = [
  { q: 'Quelles sont les étapes pour démarrer un projet de construction ?', a: "Nous vous accompagnons depuis la planification jusqu'à la réalisation, en intégrant des solutions adaptées à vos besoins spécifiques." },
  { q: 'Quels matériaux utilisez-vous pour garantir la durabilité ?', a: 'Nous utilisons des matériaux de haute qualité certifiés pour garantir la durabilité et la sécurité de vos projets.' },
  { q: 'Proposez-vous des services de rénovation ?', a: 'Oui, nous proposons des services complets de rénovation pour redonner vie à vos espaces.' },
  { q: 'Comment garantir le respect des délais ?', a: 'Nous planifions chaque étape avec précision pour garantir le respect des délais convenus.' },
  { q: 'Proposez-vous des conceptions personnalisées ?', a: 'Oui, nous offrons des conceptions sur mesure adaptées à vos besoins et à votre style.' },
  { q: 'Offrez-vous un support après construction ?', a: 'Absolument ! Nous fournissons un support complet pour garantir la satisfaction de nos clients.' },
]

function Home() {
  return (
    <div className="text-slate-900">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900" />
        <div className="absolute inset-0 opacity-30 mix-blend-screen" style={{ backgroundImage: "radial-gradient(circle at 30% 20%, rgba(248,180,0,0.35), transparent 35%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.08), transparent 30%)" }} />
        <div className="section-shell relative py-16 sm:py-20 text-white">
          <div className="grid lg:grid-cols-3 gap-6">
            {heroSlides.map((slide) => (
              <div
                key={slide.title}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur shadow-[0_25px_80px_-50px_rgba(0,0,0,0.75)]"
              >
                <img src={slide.image} alt={slide.title} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/50 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 space-y-2">
                  <h2 className="text-xl font-bold title-font">{slide.title}</h2>
                  <p className="text-sm text-slate-200">{slide.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="section-shell grid gap-6 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="glass-panel rounded-2xl p-6 text-center"
              style={{ background: 'linear-gradient(135deg, #0f172a, #111827)' }}
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: '#f8b400' }}>
                <Icon className="h-6 w-6 text-slate-900" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-amber-300">{title}</h3>
              <p className="mt-2 text-sm text-slate-200">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="section-shell grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-500">Bienvenue chez IM Builder</p>
            <h2 className="title-font text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
              Plus de 25 ans d&apos;expertise en construction
            </h2>
            <p className="text-slate-700">
              Nous transformons vos idées en réalités grâce à notre expertise en construction de bâtiments résidentiels, commerciaux et industriels. Une approche innovante pour garantir des structures solides et durables.
            </p>
            <p className="text-slate-700">
              Nos équipes qualifiées utilisent des matériaux de qualité supérieure et des techniques modernes pour répondre aux attentes les plus exigeantes. Faites confiance à IM Builder pour bâtir l&apos;avenir.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center px-5 py-3 rounded-xl font-semibold text-slate-900 shadow-lg shadow-amber-200/60"
              style={{ backgroundColor: '#f8b400' }}
            >
              En savoir plus
            </Link>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-tr from-amber-200/40 to-white/0 blur-3xl" />
            <img src="/assets/images/portfolio-1.jpg" alt="Construction d'un bâtiment moderne" className="relative w-full rounded-3xl shadow-2xl border border-white/60" />
            <div className="absolute -bottom-6 -left-4 bg-white rounded-2xl px-5 py-3 shadow-xl border border-slate-200/70">
              <p className="text-3xl font-black text-slate-900">25+</p>
              <p className="text-slate-700 font-semibold text-sm">Années de projets réussis</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="section-shell grid md:grid-cols-4 gap-3">
          {counters.map((c, idx) => (
            <div
              key={c.label}
              className="rounded-2xl p-6 text-center shadow-lg"
              style={{
                background: idx < 2 ? 'linear-gradient(135deg, #0f172a, #111827)' : 'linear-gradient(135deg, #f8b400, #ffcf5c)',
                color: idx < 2 ? '#f8b400' : '#0f172a',
              }}
            >
              <div className="text-4xl font-black title-font">{c.value}</div>
              <p className={`mt-2 font-semibold ${idx < 2 ? 'text-slate-100' : 'text-slate-900'}`}>{c.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14">
        <div className="section-shell">
          <h2 className="title-font text-center text-3xl font-bold mb-10 text-slate-900">
            Nous Offrons des Services
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.title} className="group rounded-2xl overflow-hidden glass-panel bg-white">
                <div className="relative">
                  <img src={service.image} alt={service.title} className="w-full h-56 object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 bg-white/90 text-slate-900 px-3 py-2 rounded-lg text-xs font-semibold">
                    {service.title}
                  </div>
                </div>
                <div className="p-5 text-sm text-slate-700">{service.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden rounded-none">
        <div
          className="h-72 bg-cover bg-center"
          style={{ backgroundImage: "url('/assets/images/service-3.jpg')" }}
        >
          <div className="flex items-center justify-center h-full bg-slate-900/70 backdrop-blur-sm">
            <a
              href="https://www.youtube.com/watch?v=VserdhBZIbw&ab_channel=SciencesTube"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center h-16 w-16 rounded-full text-slate-900 shadow-xl shadow-amber-300/40"
              style={{ backgroundColor: '#f8b400' }}
            >
              <Play className="h-8 w-8" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="section-shell">
          <h2 className="title-font text-center text-3xl font-bold mb-10 text-slate-900">
            Rencontrez Nos Ingénieurs
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="group rounded-2xl overflow-hidden glass-panel bg-white">
                <div className="relative">
                  <img src={member.image} alt={member.name} className="w-full h-56 object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white text-sm">
                    <div className="font-bold">{member.name}</div>
                    <div className="text-xs text-slate-200">{member.role}</div>
                  </div>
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

export default Home
