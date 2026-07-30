import { createFileRoute } from "@tanstack/react-router";
import {
  ChefHat,
  CalendarRange,
  Wifi,
  Car,
  Snowflake,
  Tv,
  Phone,
  MapPin,
  Briefcase,
  Compass,
} from "lucide-react";

import heroMotel from "@/assets/hero-motel.jpg";
import kitchenette from "@/assets/kitchenette.jpg";
import claytorLake from "@/assets/claytor-lake.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "NRV Suites — Extended Stay Suites in Dublin, Virginia" },
      {
        name: "description",
        content:
          "More than a room. Full-kitchen suites in Dublin, VA for work trips, relocations and long stays in the New River Valley. Call (540) 674-0780.",
      },
      {
        property: "og:title",
        content: "NRV Suites — Extended Stay Suites in Dublin, Virginia",
      },
      {
        property: "og:description",
        content:
          "Stay a night. Stay a while. Full kitchens, easy I-81 access and minutes from Claytor Lake.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: "NRV Suites & Extended Stay Motel",
          telephone: "+1-540-674-0780",
          foundingDate: "2003-01-01",
          address: {
            "@type": "PostalAddress",
            streetAddress: "117 Dominion Drive",
            addressLocality: "Dublin",
            addressRegion: "VA",
            postalCode: "24084",
            addressCountry: "US",
          },
          amenityFeature: [
            { "@type": "LocationFeatureSpecification", name: "Full kitchen" },
            { "@type": "LocationFeatureSpecification", name: "Free parking" },
            { "@type": "LocationFeatureSpecification", name: "Wi-Fi" },
            { "@type": "LocationFeatureSpecification", name: "Air conditioning" },
          ],
        }),
      },
    ],
  }),
});

const PHONE = "(540) 674-0780";
const PHONE_HREF = "tel:+15406740780";

const roomFeatures = [
  {
    icon: ChefHat,
    title: "Full Kitchen",
    body: "Pots, pans, glasses and the counter space to use them. Cook your own meals instead of eating out every night.",
  },
  {
    icon: CalendarRange,
    title: "Extended Stays",
    body: "Nightly, weekly or monthly. Built for people in the New River Valley for work, relocation or a longer visit.",
  },
  {
    icon: Snowflake,
    title: "Essential Comfort",
    body: "Air conditioning, TV, Wi-Fi and parking at your door — the basics you actually need, kept clean and working.",
  },
];

const distances = [
  { place: "Interstate 81", detail: "1.3 miles" },
  { place: "New River Valley Airport", detail: "3.5 miles" },
  { place: "Wilderness Road Museum", detail: "5 minutes" },
  { place: "Randolph Park", detail: "5 minutes" },
  { place: "Claytor Lake State Park", detail: "9 minutes" },
  { place: "St. Albans Sanatorium", detail: "13 minutes" },
  { place: "Radford", detail: "Nearby" },
  { place: "Blacksburg / Virginia Tech", detail: "Easy drive" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <div className="leading-none">
            <span className="font-display text-xl font-700 tracking-tight text-primary">
              NRV SUITES
            </span>
            <span className="mt-1 block eyebrow text-muted-foreground">
              NRV Suites & Extended Stay Motel · Dublin, Virginia
            </span>
          </div>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 border border-primary px-4 py-2 text-sm font-600 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <Phone className="size-4" aria-hidden="true" />
            {PHONE}
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative isolate">
          <img
            src={heroMotel}
            alt="NRV Suites exterior at golden hour with lit doorways and mountain ridge behind"
            width={1920}
            height={1088}
            className="absolute inset-0 size-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ backgroundImage: "var(--gradient-dusk)" }}
            aria-hidden="true"
          />
          <div className="relative mx-auto flex max-w-6xl flex-col justify-end px-5 pb-16 pt-40 sm:pt-56">
            <p className="eyebrow text-ink-foreground/75">
              Extended stay in the New River Valley
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] font-700 text-ink-foreground sm:text-6xl">
              Stay a night.
              <br />
              Stay a while.
            </h1>
            <p className="mt-5 max-w-xl text-base text-ink-foreground/85 sm:text-lg">
              Fully equipped suites in Dublin, Virginia for travelers who need
              more than a hotel room.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#stay"
                className="bg-accent px-6 py-3 text-sm font-700 tracking-wide text-accent-foreground uppercase transition-opacity hover:opacity-90"
              >
                Book your stay
              </a>
              <a
                href={PHONE_HREF}
                className="border border-ink-foreground/50 px-6 py-3 text-sm font-700 tracking-wide text-ink-foreground uppercase transition-colors hover:bg-ink-foreground hover:text-ink"
              >
                Call {PHONE}
              </a>
            </div>
          </div>
        </section>

        {/* More than a room */}
        <section className="border-b border-border py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow text-accent">More than a room</p>
              <h2 className="mt-4 font-display text-3xl font-700 text-primary sm:text-4xl">
                A room that works like home
              </h2>
              <p className="mt-4 max-w-lg text-muted-foreground">
                Guests describe our suites as small studio apartments — because
                that's how they use them. Some stays are overnight. Some become
                temporary homes.
              </p>
              <dl className="mt-8 space-y-6">
                {roomFeatures.map(({ icon: Icon, title, body }) => (
                  <div key={title} className="rule-accent pl-5">
                    <dt className="flex items-center gap-2 font-display text-lg font-600 text-foreground">
                      <Icon className="size-5 text-accent" aria-hidden="true" />
                      {title}
                    </dt>
                    <dd className="mt-1 text-sm text-muted-foreground">{body}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <img
              src={kitchenette}
              alt="Suite kitchenette with stove, cookware, coffee maker and dining table"
              width={1280}
              height={960}
              loading="lazy"
              className="h-full w-full object-cover"
              style={{ boxShadow: "var(--shadow-soft)" }}
            />
          </div>
        </section>

        {/* Guest stories */}
        <section className="bg-primary py-20 text-primary-foreground">
          <div className="mx-auto max-w-6xl px-5">
            <p className="eyebrow text-primary-foreground/60">
              Our guests stay for a reason
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-700 sm:text-4xl">
              Some stays are overnight. Some become temporary homes.
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <figure className="border-t border-primary-foreground/25 pt-6">
                <blockquote className="font-display text-xl leading-relaxed">
                  “I was here for 6 weeks on a job. Full kitchen — pots, pans,
                  glasses. The people running the place were super friendly.”
                </blockquote>
                <figcaption className="mt-4 eyebrow text-primary-foreground/60">
                  Contractor · Six-week stay
                </figcaption>
              </figure>
              <figure className="border-t border-primary-foreground/25 pt-6">
                <blockquote className="font-display text-xl leading-relaxed">
                  “We stayed almost six months while transitioning after moving
                  from Maryland. The rooms reminded us of studio apartments.”
                </blockquote>
                <figcaption className="mt-4 eyebrow text-primary-foreground/60">
                  Family · Relocation from Maryland
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* NRV base */}
        <section className="py-20" id="area">
          <div className="mx-auto max-w-6xl px-5">
            <p className="eyebrow text-accent">Your base for the NRV</p>
            <h2 className="mt-4 font-display text-3xl font-700 text-primary sm:text-4xl">
              117 Dominion Drive, Dublin, Virginia
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Just off I-81, minutes from Claytor Lake and within easy reach of
              Pulaski, Radford, Christiansburg and Blacksburg.
            </p>

            <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
              <div className="overflow-hidden border border-border" style={{ boxShadow: "var(--shadow-soft)" }}>
                <iframe
                  title="Map showing NRV Suites in Dublin, Virginia"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-80.75%2C36.98%2C-80.55%2C37.15&layer=mapnik&marker=37.1057%2C-80.6842"
                  className="h-[380px] w-full"
                  loading="lazy"
                />
              </div>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-4 self-start">
                {distances.map(({ place, detail }) => (
                  <li key={place} className="border-b border-border pb-3">
                    <span className="flex items-start gap-2 text-sm font-600 text-foreground">
                      <MapPin
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      {place}
                    </span>
                    <span className="mt-1 block pl-6 text-xs text-muted-foreground">
                      {detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <article className="border border-border bg-card p-8">
                <Briefcase className="size-6 text-accent" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-600 text-primary">
                  Here for work?
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  Construction, manufacturing, infrastructure and temporary
                  assignments. Weekly and monthly rates, a kitchen you can
                  actually cook in, parking at the door and Wi-Fi that keeps up.
                </p>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-600 text-muted-foreground uppercase tracking-wider">
                  <li className="flex items-center gap-1.5">
                    <Car className="size-4 text-accent" aria-hidden="true" /> Parking
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Wifi className="size-4 text-accent" aria-hidden="true" /> Wi-Fi
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Tv className="size-4 text-accent" aria-hidden="true" /> TV
                  </li>
                </ul>
              </article>
              <article className="relative isolate overflow-hidden border border-border p-8">
                <img
                  src={claytorLake}
                  alt="Claytor Lake at sunrise with forested shoreline and Blue Ridge mountains"
                  width={1280}
                  height={960}
                  loading="lazy"
                  className="absolute inset-0 -z-10 size-full object-cover"
                />
                <div
                  className="absolute inset-0 -z-10 bg-ink/70"
                  aria-hidden="true"
                />
                <Compass className="size-6 text-ink-foreground" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-600 text-ink-foreground">
                  Here to explore?
                </h3>
                <p className="mt-3 text-sm text-ink-foreground/85">
                  Claytor Lake State Park is 4,500 acres of boating, fishing and
                  swimming, nine minutes away. Add the New River, Wilderness Road
                  Regional Museum, Randolph Park and the trails around Virginia
                  Tech.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Owner story */}
        <section className="border-y border-border bg-secondary py-20">
          <div className="mx-auto max-w-3xl px-5">
            <p className="eyebrow text-accent">Since 2003</p>
            <h2 className="mt-4 font-display text-3xl font-700 text-primary sm:text-4xl">
              A local place, run by people who care
            </h2>
            <p className="mt-5 text-secondary-foreground">
              NRV Suites has been independently run in Dublin for more than two
              decades — not a chain, not a franchise. Long-stay guests keep
              mentioning the same thing in their reviews: the people running the
              property. That's not something a corporate hotel can add later.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              For some guests this is a place to sleep. For others it's home
              while they're building their next chapter.
            </p>
          </div>
        </section>

        {/* Booking CTA */}
        <section id="stay" className="py-20">
          <div className="mx-auto max-w-3xl px-5 text-center">
            <p className="eyebrow text-accent">Book your stay</p>
            <h2 className="mt-4 font-display text-3xl font-700 text-primary sm:text-4xl">
              Tell us how long you need
            </h2>
            <p className="mt-4 text-muted-foreground">
              One night, six weeks or six months — call and we'll sort out a rate
              that fits the stay.
            </p>
            <a
              href={PHONE_HREF}
              className="mt-8 inline-flex items-center gap-3 bg-accent px-8 py-4 font-display text-xl font-700 text-accent-foreground transition-opacity hover:opacity-90"
            >
              <Phone className="size-5" aria-hidden="true" />
              {PHONE}
            </a>
            <p className="mt-6 text-sm text-muted-foreground">
              117 Dominion Drive, Dublin, VA 24084
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-ink py-10 text-ink-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg font-700">NRV Suites & Extended Stay Motel</p>
            <p className="text-sm text-ink-foreground/70">
              117 Dominion Drive, Dublin, VA 24084 · {PHONE}
            </p>
          </div>
          <p className="text-xs text-ink-foreground/50">
            Concept website presented by AiMD Nexus.
          </p>
        </div>
      </footer>
    </div>
  );
}
