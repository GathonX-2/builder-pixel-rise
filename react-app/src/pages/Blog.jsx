const postsBase = [
  {
    title: 'Construction Moderne',
    image: '/assets/images/blog-1.jpg',
    meta: 'Par Admin | Construction | 15 Janvier 2024',
    excerpt: 'Découvrez les dernières techniques de construction pour des bâtiments solides.',
  },
  {
    title: 'Rénovation de Maison',
    image: '/assets/images/blog-2.jpg',
    meta: 'Par Admin | Construction | 15 Mars 2024',
    excerpt: 'Redonnez vie à vos espaces avec des idées innovantes et modernes.',
  },
  {
    title: 'Techniques Durables',
    image: '/assets/images/blog-3.jpg',
    meta: 'Par Admin | Construction | 15 Juin 2024',
    excerpt: "Adoptez des pratiques durables pour construire en harmonie avec l'environnement.",
  },
]

// Le HTML d’origine répète trois fois ces 3 cartes (9 items au total).
const posts = [...postsBase, ...postsBase, ...postsBase]

function Blog() {
  return (
    <div className="text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white">
        <div className="section-shell py-14 text-center space-y-2 relative">
          <h1 className="title-font text-3xl sm:text-4xl font-black">Blog</h1>
          <hr className="mx-auto w-24 border-white/70" />
          <p>
            <a href="/" className="text-white text-uppercase text-sm">
              Accueil /
            </a>{' '}
            <span className="font-bold text-amber-300">Blog</span>
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="section-shell">
          <div className="grid md:grid-cols-3 gap-6">
            {posts.map((post, idx) => (
              <div key={`${post.title}-${idx}`} className="group rounded-2xl overflow-hidden glass-panel bg-white">
                <div className="relative">
                  <img src={post.image} alt={post.title} className="w-full h-56 object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 bg-white/90 text-slate-900 px-3 py-1 rounded-full text-xs font-semibold shadow">
                    {post.meta}
                  </div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <span className="text-white text-3xl font-bold">+</span>
                  </div>
                </div>
                <div className="p-5 space-y-3">
                  <h5 className="title-font font-bold text-lg text-slate-900">{post.title}</h5>
                  <div className="w-12 h-0.5 bg-amber-400" />
                  <p className="text-sm text-slate-700">{post.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog
