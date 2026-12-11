const whatsappUrl =
  "https://wa.me/97470065426?text=Hello%20Al%20Afarafa%20Garage%2C%20I%20would%20like%20to%20book%20a%20car%20service.";
const mapsUrl =
  "https://www.google.com/maps?q=25.2059231,51.440423&z=17&hl=en";
const assetUrl = (filename: string) =>
  `${import.meta.env.BASE_URL}assets/${filename}`;

function Icon({
  name,
  className = "h-6 w-6",
}: {
  name: "arrow" | "check" | "map" | "phone" | "snow" | "spark" | "tool";
  className?: string;
}) {
  const paths = {
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    check: <path d="m5 12 4 4L19 6" />,
    map: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    phone: <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-4-2-2 2c-3.5-1.3-6.2-4-7.5-7.5l2-2L7 3Z" />,
    snow: (
      <>
        <path d="M12 2v20M4 7l16 10M4 17 20 7M8 4l4 3 4-3M8 20l4-3 4 3" />
        <path d="m3.5 11 4.5 1-1 4M21 13l-5-1 1-4" />
      </>
    ),
    spark: (
      <>
        <path d="m12 2 1.5 5.2L19 9l-5.5 1.8L12 16l-1.5-5.2L5 9l5.5-1.8L12 2Z" />
        <path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" />
      </>
    ),
    tool: <path d="M14.7 6.3a4 4 0 0 0-5-5L12 3.6 8.4 7.2 6.1 4.9a4 4 0 0 0 5 5L4 17l3 3 7.7-7.7a4 4 0 0 0 5-5L17.4 9.6l-3.6-3.6 2.3-2.3" />,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}

function WhatsAppLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 32 32"
    >
      <path d="M16.04 3A12.9 12.9 0 0 0 5.1 22.75L3 30l7.43-1.95A12.98 12.98 0 1 0 16.04 3Zm0 23.77c-1.96 0-3.87-.53-5.53-1.53l-.4-.24-4.41 1.16 1.18-4.3-.26-.41a10.76 10.76 0 1 1 9.42 5.32Zm5.9-8.06c-.32-.16-1.9-.94-2.2-1.05-.29-.11-.5-.16-.72.16-.21.32-.82 1.05-1 1.27-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6a9.73 9.73 0 0 1-1.79-2.23c-.19-.32-.02-.5.14-.66.15-.14.32-.37.49-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.74-.98-2.38-.26-.62-.52-.54-.72-.55h-.61c-.22 0-.56.08-.86.4-.29.32-1.12 1.1-1.12 2.68s1.15 3.1 1.31 3.32c.16.21 2.26 3.45 5.48 4.84.76.33 1.36.53 1.83.68.77.25 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

const services = [
  {
    number: "01",
    title: "Denting & Painting",
    text: "Precision body repair, scratch removal, full-body painting and flawless high-gloss finishes.",
    image: assetUrl("painting-work.png"),
    icon: "spark" as const,
  },
  {
    number: "02",
    title: "Mechanical Works",
    text: "Reliable diagnostics, engine repair and complete mechanical care for all car makes and models.",
    image: assetUrl("engine-work.png"),
    icon: "tool" as const,
  },
  {
    number: "03",
    title: "AC Works",
    text: "AC inspection, gas refill, compressor repair and cooling-system servicing for Qatar's climate.",
    image: assetUrl("ac-service.png"),
    icon: "snow" as const,
  },
  {
    number: "04",
    title: "Electrical Works",
    text: "Professional fault diagnosis, wiring repair, battery, alternator and complete electrical servicing.",
    image: assetUrl("electrical-work.png"),
    icon: "spark" as const,
  },
];

const highlights = [
  "All car makes & models",
  "Skilled bodywork specialists",
  "Quality paint & materials",
  "Clear, honest service",
];

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0c0d0f] text-white">
      <div className="border-b border-white/10 bg-[#090a0b]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-white/55 sm:px-8">
          <span>CR 152137/1</span>
          <span className="hidden uppercase sm:block">Automotive works · Doha, Qatar</span>
          <a className="transition hover:text-white" href="tel:+97470065426">
            +974 7006 5426
          </a>
        </div>
      </div>

      <header className="absolute left-0 right-0 z-20 border-b border-white/10">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a className="group flex items-center gap-3" href="#top">
            <div className="grid h-11 w-11 place-items-center rounded-full border border-[#e73538]/60 bg-[#e73538]/10">
              <span className="text-lg font-black italic text-[#e73538]">AA</span>
            </div>
            <div>
              <div className="font-display text-lg font-extrabold uppercase leading-none tracking-tight">
                Al Afarafa
              </div>
              <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.28em] text-white/50">
                Garage
              </div>
            </div>
          </a>
          <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.14em] lg:flex">
            <a className="nav-link" href="#services">Services</a>
            <a className="nav-link" href="#work">Our Work</a>
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#contact">Contact</a>
          </nav>
          <a
            className="inline-flex items-center gap-2 rounded-full bg-[#e73538] px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition hover:bg-[#ff4b4e] sm:px-5"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppLogo className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp us</span>
            <span className="sm:hidden">Chat</span>
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero-grid relative min-h-[760px] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={assetUrl("garage-sign.png")}
              alt="Al Afarafa Garage in Doha"
              className="h-full w-full object-cover object-center opacity-45"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,9,11,.98)_0%,rgba(8,9,11,.88)_42%,rgba(8,9,11,.28)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,#0c0d0f_0%,transparent_35%)]" />
          </div>
          <div className="relative mx-auto flex min-h-[760px] max-w-7xl items-center px-5 pb-14 pt-32 sm:px-8">
            <div className="max-w-3xl">
              <div className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#ff5255]">
                <span className="h-px w-10 bg-[#e73538]" />
                Professional automotive works
              </div>
              <h1 className="font-display text-[clamp(3.4rem,8vw,7.7rem)] font-black uppercase leading-[0.88] tracking-[0.01em]">
                Built to
                <br />
                <span className="text-outline tracking-[0.025em]">restore.</span>
                <br />
                Driven to last.
              </h1>
              <p className="mt-8 max-w-xl text-base leading-7 text-white/65 sm:text-lg">
                Complete denting, painting, mechanical, AC and electrical services—expert care for every car, all under one roof.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a className="primary-button" href={whatsappUrl} target="_blank" rel="noreferrer">
                  Book a service <Icon name="arrow" className="h-5 w-5" />
                </a>
                <a className="secondary-button" href={mapsUrl} target="_blank" rel="noreferrer">
                  <Icon name="map" className="h-5 w-5 text-[#e73538]" /> Get directions
                </a>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 right-0 hidden border-l border-t border-white/10 bg-black/40 px-10 py-6 backdrop-blur-md xl:block">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/40">Find us</p>
            <p className="mt-2 text-sm font-semibold">Gate 25 · Street 16 · Industrial Area</p>
          </div>
        </section>

        <section id="services" className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-end">
              <div>
                <p className="eyebrow">Complete car care</p>
                <h2 className="section-title">One garage.<br />Every service.</h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-white/55 lg:justify-self-end">
                From a small scratch to a complete model change, our experienced team combines hands-on expertise with quality materials to bring your car back to its best.
              </p>
            </div>
            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {services.map((service) => (
                <article className="service-card group" key={service.title}>
                  <img src={service.image} alt={service.title} />
                  <div className="service-overlay" />
                  <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold tracking-[0.2em] text-white/45">{service.number}</span>
                      <div className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/30 backdrop-blur">
                        <Icon name={service.icon} className="h-5 w-5" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold uppercase tracking-tight">{service.title}</h3>
                      <p className="mt-3 max-w-md text-sm leading-6 text-white/65">{service.text}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="mini-service">
                <span>05</span><h3>Model Change Works</h3><p>Exterior upgrades and precision body conversions.</p>
              </div>
              <div className="mini-service">
                <span>06</span><h3>All Car Repair & Services</h3><p>Complete scheduled maintenance and repairs.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="bg-[#f0ede7] py-24 text-[#101114] sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow !text-[#d3262a]">Real work. Real results.</p>
                <h2 className="section-title !text-[#101114]">Craftsmanship<br />you can see.</h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-black/55">
                Every panel, every finish and every repair receives the same attention to detail.
              </p>
            </div>
            <div className="gallery-grid mt-14">
              <figure className="gallery-item gallery-tall">
                <img src={assetUrl("before-after-car.png")} alt="Car body repair before and after" />
                <figcaption>Accident repair <span>Before & after</span></figcaption>
              </figure>
              <figure className="gallery-item">
                <img src={assetUrl("painting-work.png")} alt="Freshly painted red car panels" />
                <figcaption>Paint finish <span>High-gloss quality</span></figcaption>
              </figure>
              <figure className="gallery-item">
                <img src={assetUrl("paint-colors.png")} alt="Wide range of automotive paint colors" />
                <figcaption>Colour matching <span>Your colour, perfected</span></figcaption>
              </figure>
              <figure className="gallery-item gallery-wide">
                <img src={assetUrl("body-restoration.png")} alt="Major car body restoration before and after" />
                <figcaption>Body restoration <span>Built back right</span></figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="about" className="relative overflow-hidden py-24 sm:py-32">
          <div className="absolute -right-44 top-16 h-96 w-96 rounded-full bg-[#e73538]/10 blur-[120px]" />
          <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-full w-full border border-[#e73538]/30" />
              <img
                className="relative aspect-[4/3] w-full object-cover grayscale-[15%]"
                src={assetUrl("engine-work.png")}
                alt="Mechanical engine repair at Al Afarafa Garage"
              />
              <div className="absolute -bottom-6 right-4 bg-[#e73538] px-6 py-5 sm:right-8">
                <strong className="font-display text-3xl font-black">ALL</strong>
                <span className="ml-2 text-xs font-bold uppercase tracking-widest">Car brands</span>
              </div>
            </div>
            <div className="lg:pl-10">
              <p className="eyebrow">Why Al Afarafa</p>
              <h2 className="section-title">Your car is in<br />expert hands.</h2>
              <p className="mt-7 text-base leading-7 text-white/55">
                We are a full-service car garage in Doha's Industrial Area, focused on dependable workmanship, practical solutions and lasting results.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {highlights.map((item) => (
                  <div className="flex items-center gap-3 border-b border-white/10 pb-4 text-sm font-semibold" key={item}>
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#e73538]/15 text-[#ff5255]">
                      <Icon name="check" className="h-4 w-4" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
              <a className="mt-9 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#ff5255]" href={whatsappUrl} target="_blank" rel="noreferrer">
                Discuss your repair <Icon name="arrow" className="h-5 w-5" />
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden border-y border-white/10 bg-[#141518]">
          <div className="mx-auto grid max-w-7xl lg:grid-cols-[1.15fr_.85fr]">
            <div className="px-5 py-20 sm:px-8 sm:py-24 lg:pr-20">
              <p className="eyebrow">Visit the garage</p>
              <h2 className="font-display text-4xl font-black uppercase leading-none tracking-tight sm:text-6xl">
                Let's get you<br />back on the road.
              </h2>
              <div className="mt-10 grid gap-7 sm:grid-cols-2">
                <div className="flex gap-4">
                  <Icon name="map" className="h-6 w-6 shrink-0 text-[#e73538]" />
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">Location</h3>
                    <p className="mt-2 text-sm leading-6">Gate 25, Street 16<br />Al Wakkalath Street<br />Industrial Area, Doha</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Icon name="phone" className="h-6 w-6 shrink-0 text-[#e73538]" />
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">Call / WhatsApp</h3>
                    <a className="mt-2 block text-lg font-bold hover:text-[#ff5255]" href="tel:+97470065426">+974 7006 5426</a>
                    <p className="mt-1 text-sm text-white/50">Message us for a quote</p>
                  </div>
                </div>
              </div>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a className="primary-button" href={whatsappUrl} target="_blank" rel="noreferrer">
                  <WhatsAppLogo className="h-5 w-5" /> WhatsApp now
                </a>
                <a className="secondary-button" href={mapsUrl} target="_blank" rel="noreferrer">
                  Open Google Maps <Icon name="arrow" className="h-5 w-5" />
                </a>
              </div>
            </div>
            <a
              className="map-panel group relative min-h-[430px] overflow-hidden"
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Al Afarafa Garage location in Google Maps"
            >
              <img src={assetUrl("garage-sign.png")} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-[#111]/65" />
              <div className="map-lines absolute inset-0 opacity-40" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-[#e73538] shadow-[0_0_0_16px_rgba(231,53,56,.15)] transition group-hover:scale-110">
                  <Icon name="map" className="h-8 w-8" />
                </div>
              </div>
              <div className="absolute bottom-7 left-7 right-7 flex items-center justify-between border-t border-white/20 pt-5">
                <span className="text-xs font-bold uppercase tracking-[0.2em]">25.2059231, 51.440423</span>
                <Icon name="arrow" className="h-5 w-5" />
              </div>
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-[#08090a]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-xl font-black uppercase">Al Afarafa Garage</p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">Automotive works · CR 152137/1</p>
          </div>
          <p className="text-xs text-white/40">© {new Date().getFullYear()} Al Afarafa Garage. All rights reserved.</p>
          <a className="text-xs text-white/45 transition hover:text-white" href="https://www.xenosysweb.com/" target="_blank" rel="noreferrer">
            Made by <strong className="text-white/80">@Xenosys Qatar</strong> · +974 7064 3918
          </a>
        </div>
      </footer>

      <a
        className="fixed bottom-5 left-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#20b35a] text-white shadow-[0_12px_35px_rgba(0,0,0,.4)] transition hover:-translate-y-1 hover:bg-[#26c666]"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact Al Afarafa Garage on WhatsApp"
      >
        <WhatsAppLogo className="h-7 w-7" />
      </a>
    </div>
  );
}
