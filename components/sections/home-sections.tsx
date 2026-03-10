import { PRODUCTS, STATS } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="grid-overlay relative flex min-h-screen items-center justify-center px-6 pt-24 text-center">
      <div className="max-w-4xl">
        <span className="rounded-full border border-cyan/50 bg-cyan/10 px-4 py-2 text-xs tracking-[0.2em] text-cyan">🇮🇳 Made in India · Sovereign · Secure</span>
        <h1 className="mt-8 font-display text-5xl font-extrabold leading-tight md:text-7xl">India&apos;s Sovereign AI Platform</h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-textSecondary">Powering governance, enterprise, and education with AI that is secure, sovereign, and built for India.</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button className="rounded-full bg-gradient-to-r from-blue to-cyan px-6 py-3 font-semibold">Request a Demo</button>
          <button className="rounded-full border border-cyan/40 px-6 py-3 font-semibold text-cyan">Explore Solutions</button>
        </div>
      </div>
    </section>
  );
}

export function ProductGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <h2 className="font-display text-4xl font-bold">Products Overview</h2>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {PRODUCTS.map((product) => (
          <article key={product.name} className="rounded-2xl border border-cyan/20 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan/50 hover:shadow-[0_20px_60px_rgba(0,87,255,0.15)]">
            <h3 className="font-display text-2xl font-bold">{product.name}</h3>
            <p className="mt-2 text-textSecondary">{product.tagline}</p>
            <a className="mt-5 inline-flex text-cyan" href="#">Explore →</a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function StatsStrip() {
  return (
    <section className="border-y border-cyan/20 bg-bgSecondary px-6 py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 md:grid-cols-5">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-4xl font-extrabold text-cyan">{stat.value}</p>
            <p className="text-textSecondary">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
