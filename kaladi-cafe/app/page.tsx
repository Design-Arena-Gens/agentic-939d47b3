import type { LucideIcon } from "lucide-react";
import {
  ChefHat,
  Clock,
  Coffee,
  Flame,
  Instagram,
  Leaf,
  MapPin,
  Phone,
  Pizza,
  Sandwich,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";

type SignatureItem = {
  title: string;
  description: string;
  detail: string;
  icon: LucideIcon;
};

type MenuHighlight = {
  title: string;
  description: string;
  accent: string;
  icon: LucideIcon;
  items: string[];
};

const heroHighlights: SignatureItem[] = [
  {
    title: "Jammu Kaladi, daily stretched",
    description: "Crafted from fresh curd sourced in the hills and matured in-house for 24 hours.",
    detail: "Smoked and pan-seared to order for every bite.",
    icon: Leaf,
  },
  {
    title: "Stone-fired finesse",
    description: "900 degree stone deck infuses the Kaladi with charred edges and molten middles.",
    detail: "Wood and fruit husk blend fuel for consistent heat.",
    icon: Flame,
  },
  {
    title: "Nostalgia meets NCR energy",
    description: "Classic Dogri flavours elevated with contemporary plating and artisanal breads.",
    detail: "Pair it with cold brew or kahwa spritzers.",
    icon: Sparkles,
  },
];

const signatureItems: SignatureItem[] = [
  {
    title: "Kaladi Volcano Pizza",
    description: "Stone-baked pizza layered with herb marinated Kaladi, apricot chutney drizzle, and charred peppers.",
    detail: "Finished with smoked Himalayan salt.",
    icon: Pizza,
  },
  {
    title: "Dogri Street Burger",
    description: "Buttered masala bun stuffed with pounded Kaladi, tangy walnut chutney, and crispy choora crumble.",
    detail: "Our tribute to Jammu&apos;s late-night adda bites.",
    icon: Sandwich,
  },
  {
    title: "Mountain Kahwa Cold Brew",
    description: "Cold brew steeped with saffron, cardamom, and almond slivers for an uplifting finish.",
    detail: "Served over Kaladi foam for a silky sip.",
    icon: Coffee,
  },
];

const menuHighlights: MenuHighlight[] = [
  {
    title: "Woodfire Signatures",
    description: "Fire-kissed classics with Kaladi at the center.",
    accent: "Char, stretch, and a buttery finish.",
    icon: Flame,
    items: [
      "Kaladi Shikar Club Pizza",
      "Smoked Peach and Kaladi Bruschetta",
      "Charred Tandoor Kaladi Bites",
    ],
  },
  {
    title: "Street to Bistro",
    description: "Jammu nostalgia, plated for Greater Noida evenings.",
    accent: "Crisp buns, spice-rubbed fries, and chutney flights.",
    icon: Sandwich,
    items: [
      "Kaladi Kathi Roll Supreme",
      "Old Delhi x Jammu Slider Trio",
      "Butter Tandoori Kaladi Platter",
    ],
  },
  {
    title: "Weekend Socials",
    description: "Pairings for gatherings, pop-ups, and sundowners.",
    accent: "Brunch boards, fondue fires, and dessert flights.",
    icon: UtensilsCrossed,
    items: [
      "Kaladi Brunch Grazing Board",
      "Apricot and Walnut Dessert Jar",
      "Heritage Kahwa Mocktail Flight",
    ],
  },
];

const communityMoments = [
  {
    title: "Kaladi Live Station Fridays",
    description: "Watch our chefs pan-sear Kaladi on the artisan sigdi with live Dogri music.",
    detail: "Every Friday 7 PM onwards.",
  },
  {
    title: "Chef&apos;s Pairing Table",
    description: "Four-course tasting featuring seasonal produce from Jammu and local farms.",
    detail: "Limited to 12 seats each Saturday afternoon.",
  },
  {
    title: "Pop-up Collaborations",
    description: "Guest chefs reimagine Kaladi with global techniques, from Neapolitan pizzaiolos to Korean grill masters.",
    detail: "Follow @jammukaladicafe for announcements.",
  },
];

const testimonials = [
  {
    name: "Ananya Gupta",
    title: "Food Writer, NCR",
    quote:
      "Jammu Kaladi Cafe takes the soulful Kaladi from street corners to a refined, story-driven menu. The Dogri Street Burger is a revelation.",
  },
  {
    name: "Rohit Sharma",
    title: "Founder, Greater Noida Creators Collective",
    quote:
      "Their community nights are where art, music, and food collide. The team celebrates culture with every event.",
  },
  {
    name: "Shivani Bhardwaj",
    title: "Jammu Native",
    quote:
      "Feels like home. The aroma, the sear, the chutneys - they have bottled the essence of the hills for the city.",
  },
];

const contactDetails = [
  {
    label: "Visit Us",
    value: "Plot 14, Social Street, Greater Noida Extension",
    icon: MapPin,
  },
  {
    label: "Reserve a Table",
    value: "+91 98731 60210",
    icon: Phone,
    href: "tel:+919873160210",
  },
  {
    label: "Weekday Hours",
    value: "11:00 AM - 11:00 PM",
    icon: Clock,
  },
  {
    label: "Follow Updates",
    value: "@jammukaladicafe",
    icon: Instagram,
    href: "https://www.instagram.com/jammukaladicafe",
  },
];

export default function Home() {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-24 h-72 w-72 rounded-full bg-[#ca5310]/15 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-amber-200/25 blur-3xl sm:h-[26rem] sm:w-[26rem]" />
      </div>

      <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-20 px-6 pb-24 pt-10 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-6 rounded-3xl border border-white/40 bg-white/80 px-6 py-4 backdrop-blur lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-[#ca5310] p-2 text-white shadow-lg shadow-[#ca5310]/40">
              <Flame className="h-5 w-5" aria-hidden />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
                Jammu Kaladi Cafe
              </p>
              <p className="text-lg font-semibold text-slate-800">
                Jammu&apos;s Cheese. NCR&apos;s New Obsession.
              </p>
            </div>
          </div>
          <nav className="flex flex-wrap gap-4 text-sm font-medium text-slate-600 lg:items-center">
            <a className="transition hover:text-[#ca5310]" href="#story">
              Story
            </a>
            <a className="transition hover:text-[#ca5310]" href="#signature">
              Signatures
            </a>
            <a className="transition hover:text-[#ca5310]" href="#menu">
              Menu
            </a>
            <a className="transition hover:text-[#ca5310]" href="#community">
              Community
            </a>
            <a className="transition hover:text-[#ca5310]" href="#visit">
              Visit
            </a>
          </nav>
          <a
            href="#reservation"
            className="inline-flex items-center justify-center rounded-full bg-[#ca5310] px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-[#ca5310]/30 transition hover:bg-[#a0430c]"
          >
            Book a Tasting
          </a>
        </header>

        <section className="grid gap-12 rounded-[2.25rem] border border-amber-200/80 bg-white/90 p-8 shadow-xl shadow-amber-100/40 backdrop-blur md:grid-cols-[1.2fr_1fr] lg:p-12">
          <div className="space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Greater Noida Extension
            </span>
            <div className="space-y-5">
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Kaladi crafted with fire, flair, and the spirit of Jammu.
              </h1>
              <p className="text-lg leading-8 text-slate-600">
                From sizzling Kaladi platters to stone-fired pizzas and
                nostalgia-packed burgers, we celebrate Jammu&apos;s cheese with
                inventive techniques, warm Dogri hospitality, and the
                cosmopolitan beat of Greater Noida Extension.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="#menu"
                className="inline-flex items-center rounded-full bg-[#ca5310] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#ca5310]/30 transition hover:bg-[#a0430c]"
              >
                Explore the Menu
              </a>
              <a
                href="#community"
                className="inline-flex items-center rounded-full border border-[#ca5310]/40 px-6 py-3 text-sm font-semibold text-[#ca5310] transition hover:border-[#ca5310] hover:text-[#a0430c]"
              >
                Join a Community Night
              </a>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {heroHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group rounded-3xl border border-amber-200/70 bg-amber-50/70 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <span className="rounded-full bg-white p-2 text-[#ca5310] shadow-sm shadow-white/60">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <h3 className="text-base font-semibold text-slate-800">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600">{item.description}</p>
                    <p className="mt-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
          <aside className="relative flex flex-col gap-5">
            <div className="absolute -right-6 -top-6 h-44 w-44 rounded-3xl bg-[#ca5310]/20 blur-3xl" />
            <div className="relative rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-lg shadow-amber-200/40">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-500">
                  Daily Fresh Kaladi Batch
                </p>
                <ChefHat className="h-5 w-5 text-[#ca5310]" aria-hidden />
              </div>
              <p className="mt-4 text-4xl font-bold text-slate-900">32 kg</p>
              <p className="mt-3 text-sm text-slate-600">
                Hand stretched each morning, seared on cast-iron tava, and
                finished with our in-house masala mix.
              </p>
            </div>
            <div className="relative grid gap-4 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-lg shadow-slate-200/40">
              {signatureItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-[#ca5310]/10 p-2 text-[#ca5310]">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <h4 className="text-sm font-semibold text-slate-800">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-sm text-slate-600">{item.description}</p>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </aside>
        </section>

        <section
          id="story"
          className="grid gap-10 rounded-[2.25rem] border border-white/50 bg-white/85 p-8 shadow-xl shadow-amber-100/40 backdrop-blur sm:grid-cols-[1.3fr_1fr] lg:p-12"
        >
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              From the foothills to your table.
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Jammu Kaladi Cafe is a love letter to Kaladi, the stretchy,
              smoky, salted cheese that has fuelled Dogri households for
              generations. Our chefs grew up waking to the aroma of Kaladi
              searing on iron tawas. In Greater Noida Extension, we carry that
              emotion forward with modern techniques, immersive interiors, and
              collaborations that spotlight Jammu&apos;s culinary heritage.
            </p>
            <p className="text-base leading-relaxed text-slate-600">
              Every garnish has a story: apricot chutneys from Bhaderwah,
              walnut crumble from Patnitop orchards, and breads baked with
              Himalayan spring salt. Step into the warm terracotta palette,
              smell the smoky ghee, and taste a centuries-old tradition
              reborn.
            </p>
          </div>
          <div className="grid gap-4 text-slate-700">
            <div className="rounded-3xl border border-amber-200/70 bg-amber-50/80 p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
                48 Hour Story
              </p>
              <p className="mt-3 text-xl font-semibold">
                Kaladi aged, smoked, and rested for just the right pull and snap.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Twelve Signature Plates
              </p>
              <p className="mt-3 text-xl font-semibold">
                Seasonal tasting menus that pair Kaladi with farm-fresh produce.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Community First
              </p>
              <p className="mt-3 text-xl font-semibold">
                Workshops, food pop-ups, and maker markets every fortnight.
              </p>
            </div>
          </div>
        </section>

        <section
          id="signature"
          className="rounded-[2.25rem] border border-white/50 bg-white/90 p-8 shadow-xl shadow-amber-100/40 backdrop-blur lg:p-12"
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
              Signature Kaladi Craft
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Plates designed for the stretch, char, and aroma of Kaladi.
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Each creation celebrates texture - from molten centers to crispy
              edges - accompanied by chutneys, ferments, and breads that frame
              Kaladi as the hero.
            </p>
          </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
            {signatureItems.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="group rounded-[2.25rem] border border-slate-200 bg-white/95 p-6 text-left shadow-lg shadow-slate-200/60 transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-5 inline-flex rounded-full bg-[#ca5310]/10 p-3 text-[#ca5310]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600">{item.description}</p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                    {item.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="menu"
          className="rounded-[2.25rem] border border-white/50 bg-white/85 p-8 shadow-xl shadow-amber-100/40 backdrop-blur lg:p-12"
        >
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
                Curated Menu Highlights
              </p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
                A tasting of our crowd favourites.
              </h2>
            </div>
            <a
              href="#reservation"
              className="inline-flex items-center rounded-full border border-[#ca5310]/30 bg-[#ca5310]/10 px-5 py-2 text-sm font-semibold text-[#ca5310] transition hover:border-[#ca5310]/60 hover:bg-[#ca5310]/20"
            >
              Request a Detailed Menu
            </a>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {menuHighlights.map((group) => {
              const Icon = group.icon;
              return (
                <article
                  key={group.title}
                  className="flex h-full flex-col rounded-[2.25rem] border border-amber-200/60 bg-amber-50/80 p-6 shadow-lg shadow-amber-100/60"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="rounded-full bg-[#ca5310] p-2 text-white shadow-md shadow-[#ca5310]/50">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="text-xl font-semibold text-slate-900">
                      {group.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600">{group.description}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                    {group.accent}
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-slate-700">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-2xl bg-white/90 px-3 py-2 shadow-sm"
                      >
                        <span className="mt-1 h-2 w-2 rounded-full bg-[#ca5310]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="community"
          className="rounded-[2.25rem] border border-white/50 bg-white/85 p-8 shadow-xl shadow-amber-100/40 backdrop-blur lg:p-12"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
              Culture & Community
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              A living room for creators, chefs, and Kaladi loyalists.
            </h2>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {communityMoments.map((moment) => (
              <article
                key={moment.title}
                className="rounded-[2.25rem] border border-slate-200 bg-white/95 p-6 shadow-lg shadow-slate-200/60 transition hover:-translate-y-2 hover:shadow-xl"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {moment.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600">{moment.description}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  {moment.detail}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-12 grid gap-8 rounded-[2.25rem] border border-[#ca5310]/40 bg-[#ca5310]/10 p-8 text-left shadow-lg shadow-[#ca5310]/20 md:grid-cols-[1.2fr_1fr]">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#a0430c]">
                What Guests Are Saying
              </p>
              <div className="space-y-6">
                {testimonials.map((testimonial) => (
                  <blockquote
                    key={testimonial.name}
                    className="rounded-3xl bg-white/90 p-6 shadow-lg shadow-white/40"
                  >
                    <p className="text-sm text-slate-700">{testimonial.quote}</p>
                    <footer className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                      {testimonial.name} | {testimonial.title}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-white/60 bg-white/90 p-6 shadow-lg shadow-white/40">
              <h3 className="text-lg font-semibold text-slate-900">
                Host your next gathering
              </h3>
              <p className="mt-3 text-sm text-slate-600">
                From tasting dinners to micro weddings and founder meetups,
                Jammu Kaladi Cafe curates bespoke menus and immersive setups.
              </p>
              <a
                href="#reservation"
                className="mt-6 inline-flex rounded-full bg-[#ca5310] px-5 py-2 text-sm font-semibold text-white shadow-md shadow-[#ca5310]/30 transition hover:bg-[#a0430c]"
              >
                Plan an Event
              </a>
            </div>
          </div>
        </section>

        <section
          id="visit"
          className="grid gap-8 rounded-[2.25rem] border border-white/50 bg-white/85 p-8 shadow-xl shadow-amber-100/40 backdrop-blur md:grid-cols-[1.1fr_0.9fr] lg:p-12"
        >
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
              Visit Us
            </p>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Find the Kaladi hearth in Greater Noida Extension.
            </h2>
            <p className="text-base text-slate-600">
              Nestled between creative studios and co-labs, Jammu Kaladi Cafe is
              a short drive from Gaur Chowk with easy parking and terrace
              seating. Drop by for a quick Kaladi bite, a leisurely brunch, or a
              late evening Kahwa session.
            </p>
            <div className="grid gap-4">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;
                return (
                  <div
                    key={detail.label}
                    className="flex items-start gap-3 rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm"
                  >
                    <span className="mt-1 rounded-full bg-[#ca5310]/10 p-2 text-[#ca5310]">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                        {detail.label}
                      </p>
                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="mt-1 block text-sm font-semibold text-slate-800 transition hover:text-[#ca5310]"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm font-semibold text-slate-800">
                          {detail.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2.25rem] border border-slate-200 bg-gradient-to-br from-[#ca5310]/15 via-white to-amber-100 shadow-lg">
            <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(202,83,16,0.12)_50%,transparent_100%)]" />
            <div className="relative flex h-full flex-col justify-between p-8 text-slate-800">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a0430c]">
                  Directions Snapshot
                </p>
                <h3 className="mt-3 text-2xl font-bold">
                  6 minutes from Gaur City Mall via boulevard road.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Landmark: Opposite Social Street amphitheatre, beside the
                  artisan market square. Free valet on weekends, secure parking
                  during the week.
                </p>
              </div>
              <div className="mt-6 space-y-3 text-sm text-slate-700">
                <p>Nearest metro: Noida Sector 51 (Aqua) + Rapid Metro link.</p>
                <p>Ride codes: Use &quot;KALADIHEARTH&quot; on cab apps for pinned drop.</p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="reservation"
          className="rounded-[2.25rem] border border-white/50 bg-[#ca5310] p-8 text-white shadow-2xl shadow-[#ca5310]/40 sm:p-12"
        >
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em]">
                Kaladi Awaits
              </p>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Reserve a table or book the chef&apos;s pairing counter.
              </h2>
              <p className="text-sm text-amber-100">
                Share your preferred date, time, and any celebration notes. Our
                hosts will curate a menu, music, and decor palette tailored to
                your gathering.
              </p>
            </div>
            <div className="w-full max-w-sm rounded-3xl border border-white/60 bg-white/10 p-6 shadow-lg shadow-white/20 backdrop-blur">
              <form className="space-y-4 text-sm">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-white">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="mt-1 w-full rounded-2xl border border-white/40 bg-white/15 px-4 py-2 text-sm text-white placeholder:text-white/70 focus:border-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-white">
                    Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="+91"
                    className="mt-1 w-full rounded-2xl border border-white/40 bg-white/15 px-4 py-2 text-sm text-white placeholder:text-white/70 focus:border-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-white">
                    Guests & Occasion
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your plans"
                    className="mt-1 w-full rounded-2xl border border-white/40 bg-white/15 px-4 py-2 text-sm text-white placeholder:text-white/70 focus:border-white focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#ca5310] transition hover:bg-amber-100"
                >
                  Submit Request
                </button>
                <p className="text-xs text-amber-100">
                  Our concierge will call back within 30 minutes during business
                  hours.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
