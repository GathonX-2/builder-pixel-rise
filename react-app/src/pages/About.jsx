import { Building2, Headset, Cog } from 'lucide-react'

const highlights = [
  { title: 'Travailleurs Experts', desc: 'Une équipe qualifiée pour des constructions robustes et soignées.' },
  { title: 'Travail de Qualité', desc: 'Des bâtiments modernes conçus pour durer et satisfaire vos attentes.' },
  { title: 'Support 24/7', desc: 'Assistance professionnelle disponible à tout moment pour vos projets.' },
]

const featureCards = [
  {
    title: 'Accessibilité Exceptionnelle',
    desc: 'Découvrez des opportunités de construction moderne accessibles à tous grâce à nos solutions innovantes.',
  },
  {
    title: 'Meilleurs Rendements',
    desc: 'Augmentez vos économies grâce à des projets durables et des solutions à faible coût.',
  },
  {
    title: 'Simplicité Intelligente',
    desc: 'Lancez vos projets avec une interface simple et des outils pratiques adaptés à vos besoins.',
  },
]

const infoCards = [
  {
    title: '2k+ Clients Satisfaits',
    desc: 'Nos solutions innovantes et personnalisées ont obtenu une reconnaissance exceptionnelle auprès de nos clients, grâce à notre engagement, notre expertise, et nos résultats durables pour leurs projets de construction.',
    avatars: ['/assets/images/team-1.jpg', '/assets/images/team-2.jpg', '/assets/images/team-3.jpg'],
  },
  {
    title: 'Formation / Consultant',
    desc: "Découvrez des formations et des services dédiés à l'amélioration de vos projets de construction. Nous nous engageons à fournir des solutions pratiques et adaptées.",
  },
]

const gallery = [
  {
    image: '/assets/images/service-6.jpg',
    title: "Plus de 25 ans d'expertise en construction",
    text: "Nous transformons vos idées en réalités grâce à notre expertise en construction de bâtiments résidentiels, commerciaux et industriels. Une approche innovante pour garantir des structures solides et durables.",
  },
]

const ctaFeatures = ['Fiable et sécurisé', 'Approche écologique', 'Expérience utilisateur simple']

function About() {
  return (
    <div className="text-slate-900">
      {/* BLoc 1 */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white">
        <div className="section-shell py-14 text-center space-y-2 relative">
          <h1 className="title-font text-3xl sm:text-4xl font-black">À Propos de Nous</h1>
          <hr className="mx-auto w-24 border-white/70" />
          <p className="font-semibold">
            <a href="/" className="text-white uppercase">Accueil /</a>{' '}
            <span className="text-amber-300 font-bold">À Propos</span>
          </p>
        </div>
      </section>

      {/* BLoc 2 */}
      <section className="py-14">
        <div className="section-shell grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-500">Construire avec IM Builder</p>
            <h2 className="title-font text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
              Bâtir l&apos;Excellence Depuis Plus de 25 Ans
            </h2>
            <p className="text-slate-700">
              Depuis plus de deux décennies, nous avons forgé une réputation en réalisant des projets ambitieux, qu&apos;il s&apos;agisse de résidences modernes,
              de bâtiments commerciaux ou d&apos;infrastructures industrielles. Chez IM Builder, chaque projet est une œuvre unique.
            </p>
            <p className="text-slate-700">
              Nos équipes combinent expertise technique, matériaux de première qualité et technologies innovantes pour créer des structures durables,
              esthétiques et adaptées à vos besoins. IM Builder s&apos;engage à concrétiser votre vision avec professionnalisme.
            </p>
            <a
              href="#services"
              className="inline-flex items-center px-5 py-3 rounded-xl font-semibold text-slate-900 shadow-lg shadow-amber-200/60"
              style={{ backgroundColor: '#f8b400' }}
            >
              Découvrez Notre Histoire
            </a>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-tr from-amber-200/40 to-white/0 blur-3xl" />
            <img src="/assets/images/portfolio-1.jpg" alt="Construction d'un bâtiment moderne" className="relative w-full rounded-3xl shadow-2xl border border-white/60" />
          </div>
        </div>
      </section>

      {/* BLoc 3 */}
      <section className="py-10">
        <div className="grid md:grid-cols-3">
          {highlights.map((item, idx) => (
            <div
              key={item.title}
              className="text-center py-8 px-6"
              style={{
                background: idx === 1 ? 'linear-gradient(135deg, #f8b400, #ffd86a)' : 'linear-gradient(135deg, #0f172a, #111827)',
                color: idx === 1 ? '#0f172a' : '#fff',
              }}
            >
              <div className="flex justify-center mb-3">
                {idx === 0 && <Cog className="h-12 w-12" style={{ color: '#fdbe33' }} />}
                {idx === 1 && <Building2 className="h-12 w-12" style={{ color: '#030f27' }} />}
                {idx === 2 && <Headset className="h-12 w-12" style={{ color: '#fdbe33' }} />}
              </div>
              <h5 className={`font-bold ${idx === 1 ? 'text-slate-900' : 'text-amber-300'}`}>{item.title}</h5>
              <p className={`${idx === 1 ? 'text-slate-900' : 'text-slate-200'}`}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BLoc 4 */}
      <section className="py-12">
        <div className="section-shell text-center space-y-5">
          <h1 className="title-font text-3xl font-black text-amber-500">
            Changez la façon dont vous construisez. <span className="text-slate-900">Obtenez plus</span>.
          </h1>
          <p className="text-slate-700 max-w-4xl mx-auto">
            Découvrez comment IM Builder peut transformer vos projets de construction avec des solutions modernes,
            économiques et innovantes. Nos services garantissent qualité et durabilité. Passez au niveau supérieur.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-5 py-3 rounded-xl font-semibold text-slate-900 shadow-lg shadow-amber-200/60"
            style={{ backgroundColor: '#f8b400' }}
          >
            Contactez-nous
          </a>
          <div className="flex flex-wrap justify-center gap-3 text-sm font-semibold text-slate-800">
            {ctaFeatures.map((f) => (
              <div key={f} className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
                <span>✔️</span>
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLoc 5 */}
      <section className="py-12">
        <div className="section-shell grid md:grid-cols-3 gap-6">
          {featureCards.map((card) => (
            <div key={card.title} className="glass-panel rounded-2xl p-6 bg-white">
              <div className="text-amber-500 mb-3">
                <Building2 className="inline h-6 w-6" />
              </div>
              <h5 className="font-bold text-slate-900">{card.title}</h5>
              <p className="text-slate-600 text-sm mt-2">{card.desc}</p>
              <a
                href="#"
                className="inline-flex items-center justify-center px-4 py-2 mt-4 rounded-lg font-semibold text-slate-900 shadow-md shadow-amber-200/50"
                style={{ backgroundColor: '#f8b400' }}
              >
                En savoir plus
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* BLoc 6 */}
      <section className="py-14">
        <div className="section-shell space-y-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div>
              <h2 className="title-font text-2xl font-light text-amber-500">
                Construire Ensemble pour un <strong className="font-black text-slate-900">Avenir Durable</strong>
              </h2>
              <p className="text-slate-700">Votre Chemin vers des Solutions Modernes et Innovantes</p>
            </div>
            <div className="text-right text-sm">
              <a href="#" className="block text-amber-500 font-semibold mb-1">
                Projets en Groupe →
              </a>
              <a href="#" className="text-amber-500 font-semibold">
                Assistance →
              </a>
            </div>
          </div>
          <div className="grid lg:grid-cols-2 gap-4">
            <div className="glass-panel rounded-2xl p-4 bg-white flex items-center gap-4">
              <div className="flex -space-x-2">
                {infoCards[0].avatars.map((src) => (
                  <img key={src} src={src} alt="Avatar" className="h-12 w-12 rounded-full border-2 border-white shadow-sm" />
                ))}
              </div>
              <div>
                <h6 className="font-bold text-amber-500">{infoCards[0].title}</h6>
                <p className="text-slate-600 text-sm">{infoCards[0].desc}</p>
              </div>
            </div>
            <div className="glass-panel rounded-2xl p-4 bg-white">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-1 rounded bg-amber-500 text-slate-900 text-xs font-semibold">Formation</span>
                <span className="px-2 py-1 rounded border text-slate-900 text-xs font-semibold">Consultant</span>
              </div>
              <p className="text-slate-600 text-sm">{infoCards[1].desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* BLoc 7 */}
      <section className="py-14">
        <div className="section-shell grid lg:grid-cols-2 gap-10 items-center">
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-tr from-amber-200/40 to-white/0 blur-3xl" />
            <img src="/assets/images/service-6.jpg" alt="Construction d'un bâtiment moderne" className="relative w-full rounded-3xl shadow-2xl border border-white/60" />
          </div>
          <div className="space-y-4">
            <h2 className="title-font text-3xl sm:text-4xl font-black text-slate-900">Plus de 25 ans d&apos;expertise en construction</h2>
            <p className="text-slate-700">
              Nous transformons vos idées en réalités grâce à notre expertise en construction de bâtiments résidentiels, commerciaux et industriels.
              Une approche innovante pour garantir des structures solides et durables.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
