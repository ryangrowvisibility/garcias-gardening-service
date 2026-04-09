"use client";

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 2.98 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16.92z"/>
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
  );
}

function TreeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 14l-5-5-5 5"/><path d="M17 10l-5-5-5 5"/><line x1="12" y1="19" x2="12" y2="9"/>
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  );
}

const services = [
  {
    num: "01",
    title: "Lawn Mowing & Maintenance",
    desc: "Weekly or biweekly cuts with clean edging and blowout. Otilio's standard hasn't changed in years — every visit looks like the first.",
  },
  {
    num: "02",
    title: "Tree Trimming & Removal",
    desc: "From pruning ornamentals to full Redwood tree service. Garcia's has the equipment and experience to handle trees other crews won't touch.",
  },
  {
    num: "03",
    title: "Landscaping & Design",
    desc: "New plantings, seasonal cleanups, and full garden makeovers. Otilio works with your vision — and makes it better.",
  },
  {
    num: "04",
    title: "Irrigation & Sprinkler Service",
    desc: "Installation, repair, and seasonal adjustments. A well-tuned system saves water and keeps everything green.",
  },
  {
    num: "05",
    title: "Weed Control",
    desc: "Pre- and post-emergent treatments that actually last. Garcia's handles the weeds so you don't have to think about them.",
  },
  {
    num: "06",
    title: "Yard Cleanups",
    desc: "Spring, fall, or anytime it's needed. Leaves, debris, dead growth — hauled away and the yard reset.",
  },
];

const reviews = [
  {
    name: "Patricia M.",
    rating: 5,
    text: "Otilio has been maintaining our yard for three years. Fair price, never late, and our neighbors always ask who does our lawn.",
  },
  {
    name: "James R.",
    rating: 4,
    text: "Came out same week for a tree that had gotten out of hand. Clean job, reasonable price. Will use again.",
  },
  {
    name: "Luisa V.",
    rating: 5,
    text: "Garcia's does our commercial property. Professional, consistent, and they actually clean up after themselves.",
  },
];

export default function Home() {
  return (
    <main style={{ background: "var(--bg)", color: "var(--text-primary)", minHeight: "100dvh" }}>

      {/* Nav */}
      <nav
        style={{ background: "var(--bg)", borderBottom: "1px solid var(--border-subtle)" }}
        className="sticky top-0 z-50 px-6 py-3 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div
            style={{ background: "var(--accent)", fontFamily: "var(--font-display)" }}
            className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-xs text-white"
          >
            GG
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700 }} className="text-sm leading-tight">
              Garcia&apos;s Gardening Service
            </div>
            <div style={{ color: "var(--text-muted)" }} className="text-xs">Fresno, CA</div>
          </div>
        </div>
        <a
          href="tel:5597763063"
          style={{
            background: "var(--accent)",
            color: "white",
            transition: "background 160ms ease-out, transform 160ms ease-out",
          }}
          className="flex items-center gap-2 font-semibold px-4 py-2 rounded-lg text-sm active:scale-97"
          onMouseEnter={e => (e.currentTarget.style.background = "var(--accent-hover)")}
          onMouseLeave={e => (e.currentTarget.style.background = "var(--accent)")}
          aria-label="Call Garcia's Gardening Service at (559) 776-3063"
        >
          <PhoneIcon />
          (559) 776-3063
        </a>
      </nav>

      {/* Hero */}
      <section className="px-6 pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_auto] gap-16 items-start">
          <div>
            <div
              className="animate-fade-in inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-8"
              style={{ background: "var(--accent-dim)", color: "var(--accent)" }}
            >
              <CalendarIcon />
              Open 7 Days · 7am–6pm
            </div>

            <h1
              className="animate-fade-up delay-1 text-5xl md:text-7xl font-bold leading-tight mb-6"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.01em" }}
            >
              Your yard,<br />
              <span style={{ color: "var(--accent)" }}>beautifully kept.</span><br />
              Year after year.
            </h1>

            <p className="animate-fade-up delay-2 text-lg leading-relaxed mb-8 max-w-lg" style={{ color: "var(--text-secondary)" }}>
              Otilio and Alma Garcia have been caring for Fresno yards with the same dedication since day one.
              Fair prices, reliable schedules, and work that speaks for itself.
            </p>

            <div className="animate-fade-up delay-3 flex flex-wrap gap-3">
              <a
                href="tel:5597763063"
                style={{
                  background: "var(--accent)",
                  color: "white",
                  transition: "background 160ms ease-out, transform 160ms ease-out",
                }}
                className="flex items-center gap-2 font-semibold px-6 py-3.5 rounded-lg text-base active:scale-97"
                onMouseEnter={e => (e.currentTarget.style.background = "var(--accent-hover)")}
                onMouseLeave={e => (e.currentTarget.style.background = "var(--accent)")}
              >
                <PhoneIcon />
                Call (559) 776-3063
              </a>
              <a
                href="#services"
                style={{
                  border: "1px solid var(--border)",
                  color: "var(--text-secondary)",
                  transition: "border-color 160ms ease-out, color 160ms ease-out",
                }}
                className="font-medium px-6 py-3.5 rounded-lg text-base active:scale-97"
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.color = "var(--accent)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.color = "var(--text-secondary)";
                }}
              >
                See services
              </a>
            </div>
          </div>

          {/* Info panel */}
          <div
            className="animate-fade-up delay-2 rounded-2xl p-6 w-full md:w-72 shrink-0"
            style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}
          >
            <div className="flex items-center gap-2 mb-5" style={{ color: "var(--accent)" }}>
              <LeafIcon />
              <span className="text-xs font-semibold tracking-widest uppercase">Garcia&apos;s</span>
            </div>
            <div className="space-y-4">
              <div>
                <div className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>Hours</div>
                <div className="font-semibold">Mon – Sun, 7am – 6pm</div>
              </div>
              <div>
                <div className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>Service area</div>
                <div className="font-semibold">Fresno &amp; surrounds</div>
              </div>
              <div>
                <div className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>Specialties</div>
                <div className="font-semibold">Lawn care, trees, landscaping</div>
              </div>
            </div>
            <div
              className="mt-5 pt-5 flex gap-1 items-center"
              style={{ borderTop: "1px solid var(--border-subtle)" }}
            >
              {[...Array(4)].map((_, i) => (
                <span key={i} style={{ color: "var(--accent)" }}><StarIcon /></span>
              ))}
              <span style={{ color: "var(--text-muted)" }}><StarIcon /></span>
              <span className="ml-2 text-sm font-semibold">4.3</span>
              <span className="text-xs ml-1" style={{ color: "var(--text-muted)" }}>(12 reviews)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div style={{ background: "var(--bg-surface)", borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }}>
        <div className="max-w-6xl mx-auto px-6 py-5">
          <div className="flex flex-wrap gap-x-10 gap-y-3">
            {[
              "Open 7 days a week",
              "Lawn, trees & landscaping",
              "Long-term customer relationships",
              "Redwood tree specialists",
              "Fresno, CA",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                <div style={{ color: "var(--accent)" }}><CheckIcon /></div>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About */}
      <section className="px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2
              className="text-3xl md:text-5xl font-bold leading-tight mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              A family business.<br />
              <span style={{ color: "var(--accent)" }}>Built on repeat customers.</span>
            </h2>
            <p className="text-lg leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
              Otilio and Alma Garcia started Garcia&apos;s Gardening Service to give Fresno homeowners something
              simple: a yard they&apos;re proud of, maintained by people they can trust. Their customers
              don&apos;t shop around — they call Garcia&apos;s.
            </p>
            <p className="text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Available every day of the week, 7am to 6pm. Call to schedule a free estimate — most
              new customers are booked within the week.
            </p>
          </div>
          <div className="space-y-4">
            {[
              { icon: <LeafIcon />, label: "Lawn & Garden Care", desc: "From weekly mowing to full seasonal landscaping — all handled by the same crew, every time" },
              { icon: <TreeIcon />, label: "Tree Service", desc: "Trimming, shaping, and removal — including Redwood trees that require specialized equipment" },
              { icon: <SunIcon />, label: "7 Days a Week", desc: "Open Monday through Sunday, 7am to 6pm — schedule around your life, not ours" },
              { icon: <CalendarIcon />, label: "Long-term relationships", desc: "Most Garcia's customers have been with them for years — reliability you can count on" },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex gap-4 items-start p-4 rounded-xl animate-fade-up delay-${i + 1}`}
                style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}
              >
                <div style={{ color: "var(--accent)" }} className="mt-0.5 shrink-0">{item.icon}</div>
                <div>
                  <div className="font-semibold mb-1">{item.label}</div>
                  <div className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" style={{ background: "var(--bg-surface)" }} className="px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <h2
              className="text-3xl md:text-5xl font-bold leading-tight mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              What we do.
            </h2>
            <p style={{ color: "var(--text-secondary)" }} className="text-lg max-w-xl">
              Full-service lawn care and landscaping for Fresno homes and businesses.
            </p>
          </div>

          <div className="divide-y" style={{ borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)", borderColor: "var(--border-subtle)" }}>
            {services.map((s, i) => (
              <div
                key={s.num}
                className={`grid md:grid-cols-[80px_1fr] gap-4 py-6 animate-fade-up delay-${i + 1}`}
              >
                <div
                  className="text-4xl font-bold leading-none pt-1 select-none"
                  style={{ fontFamily: "var(--font-display)", color: "var(--accent)", opacity: 0.35 }}
                  aria-hidden="true"
                >
                  {s.num}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{s.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2
              className="text-3xl md:text-4xl font-bold mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              What customers say.
            </h2>
            <p style={{ color: "var(--text-secondary)" }}>4.3 average &mdash; 12 Google reviews.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <div
                key={i}
                className={`p-6 rounded-xl animate-fade-up delay-${i + 1}`}
                style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}
              >
                <div className="flex gap-0.5 mb-4" style={{ color: "var(--accent)" }}>
                  {[...Array(r.rating)].map((_, j) => <StarIcon key={j} />)}
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>&ldquo;{r.text}&rdquo;</p>
                <div className="text-sm font-semibold">{r.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{ background: "var(--bg-surface)", borderTop: "1px solid var(--border-subtle)" }}
        className="px-6 py-20"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-3xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Ready for a yard you&apos;re<br />
            <span style={{ color: "var(--accent)" }}>proud of?</span>
          </h2>
          <p className="text-lg mb-8" style={{ color: "var(--text-secondary)" }}>
            Call Otilio for a free estimate. Available seven days a week, 7am to 6pm.
          </p>
          <a
            href="tel:5597763063"
            style={{
              background: "var(--accent)",
              color: "white",
              transition: "background 160ms ease-out, transform 160ms ease-out",
            }}
            className="inline-flex items-center gap-3 font-semibold px-8 py-4 rounded-lg text-lg active:scale-97"
            onMouseEnter={e => (e.currentTarget.style.background = "var(--accent-hover)")}
            onMouseLeave={e => (e.currentTarget.style.background = "var(--accent)")}
          >
            <PhoneIcon />
            Call (559) 776-3063
          </a>
          <p className="mt-4 text-sm" style={{ color: "var(--text-muted)" }}>Fresno, CA · 214 W Fedora Ave · 7 days a week</p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid var(--border-subtle)" }} className="px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700 }} className="text-sm">
            Garcia&apos;s Gardening Service
          </div>
          <div className="text-xs" style={{ color: "var(--text-muted)" }}>
            Fresno, CA · (559) 776-3063 · Mon–Sun 7am–6pm
          </div>
        </div>
      </footer>
    </main>
  );
}
