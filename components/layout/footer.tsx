export function Footer() {
  return (
    <footer className="relative mt-20 border-t border-cyan/20 bg-bgSecondary px-6 py-14">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        <div>
          <h3 className="font-display text-2xl font-bold">Super <span className="text-cyan">AIP</span></h3>
          <p className="mt-3 text-sm text-textSecondary">India's sovereign AI SaaS platform for governance, enterprise, and education.</p>
        </div>
        <div><h4 className="font-display text-sm uppercase tracking-[0.2em] text-cyan">Solutions</h4><p className="mt-2 text-textSecondary">Enterprise AI · Education AI · Governance AI</p></div>
        <div><h4 className="font-display text-sm uppercase tracking-[0.2em] text-cyan">Company</h4><p className="mt-2 text-textSecondary">About · Research · Careers</p></div>
        <div><h4 className="font-display text-sm uppercase tracking-[0.2em] text-cyan">Connect</h4><p className="mt-2 text-textSecondary">info@superaip.com · Made in India 🇮🇳</p></div>
      </div>
    </footer>
  );
}
