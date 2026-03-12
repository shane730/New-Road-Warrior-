export default function RoadWarriorStatusSite() {
  const featuredPosts = [
    "Marriott Ambassador vs Hyatt Globalist: Which Helps More on Work Trips?",
    "My Carry-On Setup After 200+ Trips Per Year",
    "Best Airport Hotels for One-Night Business Stays",
    "What American Airlines ConciergeKey Actually Changes",
  ];

  const categories = [
    {
      title: "Hotels",
      description:
        "Real-world Marriott and Hyatt reviews, elite status strategy, and the best business-friendly airport stays.",
    },
    {
      title: "Flights",
      description:
        "Seat choices, cancellation strategy, upgrades, and what frequent flyers actually do when travel goes sideways.",
    },
    {
      title: "Gear",
      description:
        "Only travel gear that can survive hundreds of trips a year: bags, chargers, headphones, and more.",
    },
    {
      title: "Systems",
      description:
        "Packing routines, booking workflows, and repeatable habits that make constant travel easier.",
    },
  ];

  const stats = [
    { value: "200+", label: "work trips each year" },
    { value: "$100k+", label: "annual hotel + airline spend" },
    { value: "3", label: "top-tier travel programs" },
  ];

  const topPhotos = [
    {
      src: "/images/top-photo-1.jpg",
      alt: "American Airlines aircraft at gate",
    },
    {
      src: "/images/top-photo-2.jpg",
      alt: "Wing view from airplane over the ocean",
    },
    {
      src: "/images/top-photo-3.jpg",
      alt: "American Airlines ramp operations",
    },
  ];

  const galleryPhotos = [
    { src: "/images/aa1.jpg", alt: "American Airlines aircraft" },
    { src: "/images/aa2.jpg", alt: "Wing view over ocean" },
    { src: "/images/aa3.jpg", alt: "Aircraft at gate" },
    { src: "/images/aa4.jpg", alt: "Airport ramp operations" },
    { src: "/images/aa5.jpg", alt: "Aircraft lineup" },
    { src: "/images/aa6.jpg", alt: "Airport terminal view" },
    { src: "/images/aa7.jpg", alt: "Traveler with airline crew" },
    { src: "/images/aa8.jpg", alt: "Ramp vehicle and aircraft" },
    { src: "/images/aa9.jpg", alt: "American Airlines ramp sunset" },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-lg font-semibold tracking-tight">Road Warrior Status</p>
            <p className="text-sm text-white/60">Business travel advice from the road</p>
          </div>
          <nav className="hidden gap-6 text-sm text-white/80 md:flex">
            <a href="#start" className="hover:text-white">
              Start Here
            </a>
            <a href="#categories" className="hover:text-white">
              Categories
            </a>
            <a href="#articles" className="hover:text-white">
              Articles
            </a>
            <a href="#photos" className="hover:text-white">
              Photos
            </a>
            <a href="#newsletter" className="hover:text-white">
              Newsletter
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Photo Carousel from your travels */}
        <section className="w-full overflow-hidden">
          <div className="grid h-[420px] grid-cols-1 gap-2 md:grid-cols-3">
            {topPhotos.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                className="h-full w-full object-cover"
              />
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
          <div>
            <div className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">
              Marriott Ambassador • Hyatt Globalist • AA ConciergeKey
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Business travel advice from someone on the road 200+ times a year.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
              Hotel strategy, airline tips, and travel gear that actually holds up under constant use. Built for consultants, sales teams, executives, and anyone who lives out of a carry-on.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#start"
                className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950 shadow-lg shadow-white/10 transition hover:scale-[1.02]"
              >
                Start Here
              </a>
              <a
                href="#newsletter"
                className="rounded-2xl border border-white/15 px-5 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/5"
              >
                Join the Newsletter
              </a>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-500/5">
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-200/80">Why trust this site</p>
              <p className="mt-4 text-xl font-semibold">Real-world experience, not vacation-blog theory.</p>
              <p className="mt-3 text-white/70">
                Every recommendation comes from actual travel patterns, repeated stays, real booking decisions, and the gear that survives heavy weekly use.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                  <p className="mt-2 text-sm text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="start" className="border-y border-white/10 bg-white/[0.03]">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-200/80">Start Here</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
                Travel smarter, stay better, and waste less time on the road.
              </h2>
              <p className="mt-4 text-lg text-white/70">
                This site is built for frequent business travelers who care about status, speed, comfort, and reliability — without turning travel into a second job.
              </p>
            </div>
          </div>
        </section>

        <section id="categories" className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-200/80">Categories</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">What readers will find here</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {categories.map((category) => (
              <div
                key={category.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:bg-white/[0.07]"
              >
                <h3 className="text-xl font-semibold">{category.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/70">{category.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="articles" className="mx-auto max-w-7xl px-6 pb-20">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/8 to-white/3 p-8 md:p-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-200/80">Featured Guides</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">Strong first articles for launch</h2>
              <p className="mt-4 text-white/70">
                These are the kinds of practical guides that attract readers with real intent and give you natural places to monetize with affiliate links later.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {featuredPosts.map((post, index) => (
                <div key={post} className="rounded-3xl border border-white/10 bg-black/20 p-5">
                  <p className="text-sm text-cyan-200/80">Guide {index + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-7">{post}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200/80">Monetization</p>
              <h3 className="mt-3 text-xl font-semibold">Affiliate-first</h3>
              <p className="mt-3 text-white/70">
                Build around hotel bookings, flight tools, travel gear, insurance, and useful products that match high-intent articles.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200/80">Trust</p>
              <h3 className="mt-3 text-xl font-semibold">Experience-led</h3>
              <p className="mt-3 text-white/70">
                Your unfair advantage is the volume of real trips. Lean into repeated stays, repeated flights, and actual long-term testing.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200/80">Growth</p>
              <h3 className="mt-3 text-xl font-semibold">Email list</h3>
              <p className="mt-3 text-white/70">
                Capture readers with a weekly road-warrior briefing covering gear, hotel strategy, and what changed on the road.
              </p>
            </div>
          </div>
        </section>

        <section id="newsletter" className="mx-auto max-w-5xl px-6 pb-24">
          <div className="rounded-[2rem] border border-cyan-400/20 bg-cyan-400/10 p-8 text-center shadow-2xl shadow-cyan-500/10 md:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-100/90">Newsletter</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">Join the Road Warrior Briefing</h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/75">
              One useful email each week with new travel guides, tested gear, and practical status strategy from someone who is constantly in transit.
            </p>
            <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="h-12 flex-1 rounded-2xl border border-white/15 bg-black/20 px-4 text-white placeholder:text-white/40 outline-none ring-0"
              />
              <button className="h-12 rounded-2xl bg-white px-5 font-semibold text-neutral-950 transition hover:scale-[1.02]">
                Subscribe
              </button>
            </div>
          </div>
        </section>

        <section id="photos" className="mx-auto max-w-7xl px-6 pb-24">
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-200/80">From the Road</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Real trips, real flights, real experiences
            </h2>
            <p className="mt-4 text-white/70">
              Photos from actual work trips and airport moments. This is the reality of flying hundreds of times a year.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {galleryPhotos.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                className="h-64 w-full rounded-2xl object-cover"
                alt={photo.alt}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/50">
        Road Warrior Status • Built for frequent business travelers
      </footer>
    </div>
  );
}
