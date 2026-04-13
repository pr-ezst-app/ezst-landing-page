const Index = () => {
  return (
    <main className="min-h-screen bg-[#FAF9F7] flex flex-col">
      {/* Noise texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.025] z-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />

      {/* Header */}
      <header className="px-10 pt-10 flex items-center justify-between opacity-0 animate-fade-in">
        <span className="font-mono text-xs tracking-[0.2em] text-[#999] uppercase">
          yaroc.d
        </span>
        <span className="font-mono text-xs tracking-[0.2em] text-[#ccc] uppercase">
          2026
        </span>
      </header>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">

        {/* Eyebrow */}
        <div className="opacity-0 animate-fade-up mb-6">
          <span className="font-mono text-xs tracking-[0.35em] text-[#aaa] uppercase">
            available for collaboration
          </span>
        </div>

        {/* Headline */}
        <h1
          className="font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.92] tracking-tight text-[#1a1a1a] opacity-0 animate-fade-up-d1"
          style={{ fontWeight: 300 }}
        >
          Let's build
          <br />
          <em className="italic" style={{ fontWeight: 300 }}>something</em>
          <br />
          together.
        </h1>

        {/* Divider */}
        <div className="mt-12 mb-10 w-px h-16 bg-[#d0cdc8] opacity-0 animate-fade-up-d2" />

        {/* Description */}
        <p
          className="font-display text-[clamp(1.1rem,2vw,1.4rem)] text-[#777] leading-relaxed max-w-md opacity-0 animate-fade-up-d2"
          style={{ fontWeight: 300 }}
        >
          Ideas, projects, questions —<br />
          drop me a line anytime.
        </p>

        {/* Email CTA */}
        <div className="mt-12 opacity-0 animate-fade-up-d3">
          <a
            href="mailto:yaroc.d@gmail.com"
            className="group inline-flex flex-col items-center gap-1"
          >
            <span className="font-mono text-xs tracking-[0.25em] text-[#aaa] uppercase mb-2 transition-colors duration-300 group-hover:text-[#888]">
              write to me
            </span>
            <span
              className="font-display text-[clamp(1.2rem,3vw,2rem)] text-[#1a1a1a] transition-all duration-500 group-hover:tracking-widest"
              style={{ fontWeight: 400, letterSpacing: '0.01em' }}
            >
              yaroc.d@gmail.com
            </span>
            <span className="mt-1 block h-px w-0 bg-[#1a1a1a] transition-all duration-500 group-hover:w-full" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-10 py-8 flex items-center justify-center opacity-0 animate-fade-in">
        <span className="font-mono text-[10px] tracking-[0.25em] text-[#ccc] uppercase">
          All rights reserved
        </span>
      </footer>
    </main>
  );
};

export default Index;
