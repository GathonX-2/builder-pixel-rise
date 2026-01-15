import { Hammer, House, Briefcase, Wrench, Building2, Users } from 'lucide-react'

const hero = {
  title: 'Services',
  breadcrumb: 'Services',
  bg: '#fdbe33',
}

const introCards = [
  {
    icon: Wrench,
    title: 'Équipements Modernes',
    desc: 'Des outils et technologies de pointe pour garantir une construction précise et efficace.',
    bg: '#030f27',
    dark: true,
  },
  {
    icon: House,
    title: 'Constructions Résidentielles',
    desc: 'Des maisons solides, esthétiques et parfaitement adaptées à vos besoins.',
    bg: '#fdbe33',
    dark: false,
  },
  {
    icon: Briefcase,
    title: 'Projets Commerciaux',
    desc: 'Des solutions personnalisées pour vos bureaux et bâtiments commerciaux modernes.',
    bg: '#030f27',
    dark: true,
  },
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

const counters = [
  { icon: Wrench, value: 120, label: 'Équipements Modernes' },
  { icon: Users, value: 500, label: 'Clients Satisfaits' },
  { icon: Building2, value: 800, label: 'Bâtiments Conçus' },
  { icon: Hammer, value: 920, label: 'Projets en Cours' },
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
  { q: 'Quelles sont les étapes pour démarrer un projet de construction ?', a: "Nous vous accompagnons depuis la planification jusqu'à la réalisation, en intégrant des solutions adaptées à vos besoins spécifiques." },
  { q: 'Quels matériaux utilisez-vous pour garantir la durabilité ?', a: 'Nous utilisons des matériaux de haute qualité certifiés pour garantir la durabilité et la sécurité de vos projets.' },
  { q: 'Proposez-vous des services de rénovation ?', a: 'Oui, nous proposons des services complets de rénovation pour redonner vie à vos espaces.' },
  { q: 'Comment garantir le respect des délais ?', a: 'Nous planifions chaque étape avec précision pour garantir le respect des délais convenus.' },
  { q: 'Proposez-vous des conceptions personnalisées ?', a: 'Oui, nous offrons des conceptions sur mesure adaptées à vos besoins et à votre style.' },
  { q: 'Offrez-vous un support après construction ?', a: 'Absolument ! Nous fournissons un support complet pour garantir la satisfaction de nos clients.' },
]

function Services() {
  return (
    <div className="text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white">
        <div className="section-shell py-14 text-center space-y-2 relative">
          <h1 className="title-font text-3xl sm:text-4xl font-black">{hero.title}</h1>
          <hr className="mx-auto w-24 border-white/70" />
          <p>
            <a href="/" className="text-white text-uppercase text-sm">
              Accueil /
            </a>{' '}
            <span className="font-bold text-amber-300">{hero.breadcrumb}</span>
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="section-shell grid lg:grid-cols-2 gap-10 items-center">
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-tr from-amber-200/40 to-white/0 blur-3xl" />
            <img src="/assets/images/portfolio-1.jpg" alt="Services de construction modernes" className="relative w-full rounded-3xl shadow-2xl border border-white/60" />
          </div>
          <div className="space-y-5">
            <h6 className="font-bold text-amber-500 uppercase tracking-wide">Solutions Sur Mesure</h6>
            <h2 className="title-font text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
              Solutions Complètes pour Tous Vos Projets de Construction
            </h2>
            <p className="text-slate-700">
              Que ce soit pour des maisons résidentielles, des bâtiments commerciaux ou des infrastructures industrielles, nous proposons des services sur mesure adaptés à vos besoins spécifiques.
            </p>
            <p className="text-slate-700">
              Avec des techniques de pointe et des matériaux de haute qualité, nous assurons des réalisations solides, durables et esthétiques. Chez IM Builder, votre vision devient réalité.
            </p>
            <a
              href="#services"
              className="inline-flex items-center px-5 py-3 rounded-xl font-semibold text-slate-900 shadow-lg shadow-amber-200/60"
              style={{ backgroundColor: '#f8b400' }}
            >
              Découvrir Nos Services
            </a>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="grid md:grid-cols-3">
          {introCards.map((card) => (
            <div
              key={card.title}
              className="text-center py-8 px-6"
              style={{
                background: card.dark ? 'linear-gradient(135deg, #0f172a, #111827)' : 'linear-gradient(135deg, #f8b400, #ffd86a)',
                color: card.dark ? '#fff' : '#030f27',
              }}
            >
              <div className="flex justify-center mb-3">
                <card.icon className="h-12 w-12" style={{ color: card.dark ? '#fdbe33' : '#030f27' }} />
              </div>
              <h5 className={`font-bold ${card.dark ? 'text-amber-300' : 'text-slate-900'}`}>{card.title}</h5>
              <p className={`${card.dark ? 'text-slate-200' : 'text-slate-900'}`}>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12">
        <div className="section-shell text-center space-y-4">
          <h1 className="title-font text-3xl font-black text-amber-500">
            Révolutionnez votre approche de la construction. <span className="text-slate-900">Faites la différence</span>.
          </h1>
          <p className="text-slate-700 max-w-4xl mx-auto">
            Chez IM Builder, nous vous accompagnons dans la transformation de vos idées en réalisations concrètes grâce à notre expertise en construction.
            Nos solutions modernes et personnalisées sont conçues pour répondre à vos attentes, que ce soit pour des projets résidentiels, commerciaux ou industriels.
            Avec une équipe de professionnels qualifiés, des matériaux de qualité supérieure et des technologies de pointe, nous garantissons des résultats durables, esthétiques et économiques.
          </p>
        </div>
      </section>

      <section id="services" className="py-14">
        <div className="section-shell">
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

      <section className="py-14">
        <div className="section-shell grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <h2 className="title-font text-3xl sm:text-4xl font-black text-slate-900">Des Services Innovants pour Tous Vos Besoins en Construction</h2>
            <p className="text-slate-700">
              Que vous souhaitiez construire une maison résidentielle, un bâtiment professionnel ou des infrastructures complexes,
              IM Builder propose des solutions adaptées et personnalisées pour garantir la réussite de votre projet.
            </p>
            <p className="text-slate-700">
              Avec une expertise éprouvée, des matériaux de qualité supérieure et des méthodes modernes, nous bâtissons des structures solides, esthétiques et respectueuses de l&apos;environnement.
              Transformez vos idées en réalisations concrètes avec IM Builder.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-tr from-amber-200/40 to-white/0 blur-3xl" />
            <img src="/assets/images/portfolio-1.jpg" alt="Services de construction modernes" className="relative w-full rounded-3xl shadow-2xl border border-white/60" />
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="section-shell grid lg:grid-cols-2 gap-10 items-center">
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-tr from-amber-200/40 to-white/0 blur-3xl" />
            <img src="/assets/images/portfolio-1.jpg" alt="Services de construction modernes" className="relative w-full rounded-3xl shadow-2xl border border-white/60" />
          </div>
          <div className="space-y-4">
            <h2 className="title-font text-3xl sm:text-4xl font-black text-slate-900">Une Expertise Complète pour Réaliser Vos Projets de Construction</h2>
            <p className="text-slate-700">
              Que ce soit pour des habitations modernes, des espaces professionnels ou des structures industrielles,
              IM Builder est votre partenaire idéal pour des projets conçus sur mesure, répondant à vos exigences et à vos ambitions.
            </p>
            <p className="text-slate-700">
              Grâce à notre savoir-faire, à l&apos;utilisation de matériaux haut de gamme et à des techniques de construction innovantes,
              nous garantissons des réalisations durables, fonctionnelles et élégantes. IM Builder concrétise vos rêves avec précision et efficacité.
            </p>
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
              <c.icon className="mx-auto h-10 w-10" style={{ color: idx < 2 ? '#fdbe33' : '#030f27' }} />
              <div className="text-4xl font-black title-font">{c.value}</div>
              <p className={`mt-2 font-semibold ${idx < 2 ? 'text-slate-100' : 'text-slate-900'}`}>{c.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 bg-slate-50">
        <div className="section-shell text-center">
          <h2 className="title-font text-2xl sm:text-3xl font-bold uppercase mb-8 text-amber-500">Ce Que Disent Nos Clients</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="glass-panel rounded-2xl p-6 bg-white space-y-4">
                <img src={t.image} alt={t.name} className="mx-auto h-24 w-24 rounded-full object-cover" />
                <p className="text-amber-500 text-3xl font-black">“</p>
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

export default Services
