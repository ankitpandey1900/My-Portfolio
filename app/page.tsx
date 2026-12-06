import Link from 'next/link';

const THEMES = [
  { href: '/solar-system', title: 'Space', desc: 'An immersive 3D solar system. Planets are my sections.' },
  { href: '/profile', title: 'Profile', desc: 'A clean, simple page with everything laid out to read.' },
];

export default function ChooseTheme() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-10 px-6 bg-[#030305] text-white">
      <div className="text-center">
        <p className="text-xs font-mono uppercase tracking-widest text-white/40 mb-3">Ankit Pandey</p>
        <h1 className="text-3xl md:text-5xl font-display font-bold">How do you want to explore?</h1>
      </div>
      <div className="grid md:grid-cols-2 gap-6 w-full max-w-3xl">
        {THEMES.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="group p-8 rounded-3xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/30 transition-colors"
          >
            <h2 className="text-2xl font-display font-bold mb-2">{t.title} →</h2>
            <p className="text-white/50 font-light">{t.desc}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
