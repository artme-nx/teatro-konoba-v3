import { SiteHeader } from "@/components/site-header";
import { RevealInit } from "@/components/reveal-init";

const IMG = {
  hero: "https://images.unsplash.com/photo-1759866614095-d867221143f7",
  courtyard: "https://images.unsplash.com/photo-1773411002647-5d562f031f6c",
  interior: "https://images.unsplash.com/photo-1758952529044-9727671a8e4a",
  calamari: "https://images.unsplash.com/photo-1675377668870-baf9b35763f9",
  charcuterie: "https://images.unsplash.com/photo-1773754109448-13d2af138059",
  shrimpPasta: "https://images.unsplash.com/photo-1677681483419-e18aa1376db7",
  seafoodPlatter: "https://images.unsplash.com/photo-1779333863055-9aaeb540cc4a",
  tuna: "https://images.unsplash.com/photo-1710775694310-f6ba7ba8e4df",
  dessert: "https://images.unsplash.com/photo-1780798465831-de1e4d58ee46",
  tableSetting: "https://images.unsplash.com/photo-1781090876896-2dd07110eb55",
  octopusGrill: "https://images.unsplash.com/photo-1764397514323-e2fbf55e3091",
  stoneWall: "https://images.unsplash.com/photo-1654773385632-eed60e7a8fe6",
};

function img(url: string, w: number, q = 80) {
  return `${url}?auto=format&fit=crop&w=${w}&q=${q}`;
}

const MENU = [
  {
    cat: "Za početak",
    image: IMG.calamari,
    dishes: [
      { name: "Pržene lignje", desc: "Hrskavo pržene svježe lignje, limun i domaći umak od češnjaka." },
      { name: "Daska pršuta i sira", desc: "Dalmatinski pršut, ovčji sir, masline i pekmez od smokava, uz topli kruh." },
      { name: "Tuna carpaccio", desc: "Tanko rezana tuna, kapari, rukola i maslinovo ulje." },
      { name: "Salata od hobotnice", desc: "Kuhana hobotnica, krumpir, crveni luk i vinski ocat." },
    ],
  },
  {
    cat: "Tjestenine i rižoti",
    image: IMG.shrimpPasta,
    dishes: [
      { name: "Tjestenina sa škampima", desc: "Domaća tjestenina, svježi škampi, bijelo vino, češnjak i peršin." },
      { name: "Crni rižot", desc: "Rižot bojan sipinim crnilom, komadići sipe i naribani parmezan." },
      { name: "Njoki sa škampima", desc: "Domaći njoki, škampi, cherry rajčica i svježi bosiljak." },
    ],
  },
  {
    cat: "Riba i plodovi mora",
    image: IMG.seafoodPlatter,
    dishes: [
      { name: "Plata plodova mora za dvoje", desc: "Škampi, dagnje, hobotnica i riba dana, servirano na velikom pladnju." },
      { name: "Hobotnica s gradela", desc: "Sočna hobotnica pečena na žaru, maslinovo ulje i domaći začini." },
      { name: "Odrezak tune", desc: "Lagano pečena tuna, rukola i umak od soje i limuna." },
      { name: "Riba dana", desc: "Svježi jutarnji ulov, pripremljen na žaru, uz blitvu i krumpir." },
    ],
  },
  {
    cat: "Za kraj",
    image: IMG.dessert,
    dishes: [
      { name: "Rožata", desc: "Tradicionalni dalmatinski kremasti desert s notom likera od ruže." },
      { name: "Fritule", desc: "Tople domaće fritule s rogačem i šećerom u prahu." },
    ],
  },
];

const GALLERY = [
  { src: IMG.courtyard, alt: "Kameno pročelje i vanjski stolovi u dvorištu", tall: true },
  { src: IMG.stoneWall, alt: "Detalj stare kamene zidine" },
  { src: IMG.octopusGrill, alt: "Hobotnica na žaru iznad žeravice" },
  { src: IMG.tableSetting, alt: "Postavljen stol u dvorištu uz svijeće i cvijeće", wide: true },
  { src: IMG.charcuterie, alt: "Daska pršuta i sira uz čašu vina" },
  { src: IMG.tuna, alt: "Odrezak tune s rukolom na tanjuru", wide: true },
];

export default function Home() {
  return (
    <>
      <RevealInit />
      <SiteHeader />

      {/* HERO */}
      <section className="relative h-screen min-h-[640px] overflow-hidden flex items-end">
        <div className="absolute inset-0">
          <img
            id="heroImg"
            src={img(IMG.hero, 1900)}
            alt="Kamena terasa u sumrak, obasjana toplim svjetlima"
            className="h-full w-full object-cover scale-[1.14] will-change-transform"
          />
          <div className="absolute inset-0" style={{ background: "var(--hero-vignette)" }} />
          <div className="absolute inset-0" style={{ background: "var(--hero-glow)" }} />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20">
          <span className="text-label reveal block mb-5" style={{ color: "#E3A47C" }}>
            Konoba · Stari grad, Zadar
          </span>
          <h1
            className="font-display reveal max-w-[18ch]"
            style={{ fontSize: "var(--hero-title-size)", lineHeight: "var(--hero-title-leading)", color: "#FBF3E4" }}
          >
            Dvorište u kojem svaka večer postaje <em className="italic" style={{ color: "#E3A47C" }}>predstava</em>.
          </h1>
          <p className="reveal mt-6 max-w-[46ch] text-[1.05rem]" style={{ color: "rgba(251,243,228,0.82)" }}>
            Konoba u sunčanom kamenom dvorištu starog Zadra — svježa riba, dugi stolovi i večeri koje traju do kasno u noć.
          </p>
          <div className="reveal mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#kontakt"
              className="rounded-full px-8 py-4 text-[0.8rem] uppercase tracking-[0.12em] font-medium transition-transform hover:-translate-y-0.5"
              style={{ background: "var(--button-primary-bg)", color: "var(--button-primary-fg)" }}
            >
              Rezerviraj stol
            </a>
            <a
              href="#jelovnik"
              className="border-b pb-1 text-[0.9rem] transition-colors"
              style={{ borderColor: "rgba(251,243,228,0.4)", color: "#FBF3E4" }}
            >
              Pogledaj jelovnik →
            </a>
          </div>
        </div>
      </section>

      {/* STATS / SOCIAL PROOF */}
      <div className="border-b" style={{ background: "var(--card)", borderColor: "var(--surface-line)" }}>
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-14 px-6 py-8 text-center">
          <div>
            <div className="font-display text-4xl" data-count="4.8" data-dec="1" style={{ color: "var(--foreground)" }}>
              4.8
            </div>
            <div className="text-label mt-1" style={{ color: "var(--muted-foreground)" }}>★ TripAdvisor ocjena</div>
          </div>
          <div>
            <div className="font-display text-4xl" data-count="531" data-suffix="+" style={{ color: "var(--foreground)" }}>
              531+
            </div>
            <div className="text-label mt-1" style={{ color: "var(--muted-foreground)" }}>Recenzija</div>
          </div>
          <div>
            <div className="font-display text-4xl" style={{ color: "var(--foreground)" }}>#1</div>
            <div className="text-label mt-1" style={{ color: "var(--muted-foreground)" }}>Od 292 restorana u Zadru</div>
          </div>
        </div>
      </div>

      {/* MANIFESTO */}
      <section id="dvoriste" className="py-28 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <span className="text-label reveal block mb-6" style={{ color: "var(--ember)" }}>Naša pozornica</span>
          <p className="font-display reveal text-[clamp(1.6rem,3.2vw,2.5rem)] leading-snug" style={{ color: "var(--foreground)" }}>
            Kameno dvorište, miris s roštilja i tanjur koji igra glavnu ulogu —{" "}
            <em className="italic" style={{ color: "var(--ember)" }}>svako jelo je čin, svaka večera predstava.</em>
          </p>
        </div>
      </section>

      {/* MENU */}
      <section id="jelovnik" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="reveal mb-16 text-center">
            <span className="text-label block mb-4" style={{ color: "var(--ember)" }}>Jelovnik</span>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.2rem)]" style={{ color: "var(--foreground)" }}>
              Repertoar <em className="italic" style={{ color: "var(--ember)" }}>konobe</em>
            </h2>
            <p className="mt-4 text-[0.95rem]" style={{ color: "var(--muted-foreground)" }}>
              Jelovnik prati sezonu i dnevni ulov. Cijene na upit u konobi.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            {MENU.map((group, i) => (
              <div
                key={group.cat}
                className={`reveal grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl ${
                  i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                }`}
                style={{ background: "var(--card)" }}
              >
                <div className="min-h-[280px] md:min-h-[360px] overflow-hidden">
                  <img src={img(group.image, 900)} alt={group.cat} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="flex flex-col justify-center p-9 md:p-12">
                  <div className="text-label mb-4" style={{ color: "var(--ember)" }}>{group.cat}</div>
                  <div className="flex flex-col">
                    {group.dishes.map((d) => (
                      <div key={d.name} className="border-b py-4 last:border-none" style={{ borderColor: "var(--surface-line)" }}>
                        <div className="font-display text-xl" style={{ color: "var(--foreground)" }}>{d.name}</div>
                        <div className="mt-1 text-[0.92rem]" style={{ color: "var(--muted-foreground)" }}>{d.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section id="prica" className="py-24" style={{ background: "var(--card)" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2">
          <div className="reveal h-[420px] md:h-[540px] overflow-hidden rounded-2xl">
            <img src={img(IMG.interior, 1000)} alt="Gosti za stolovima ispod kamenih svodova" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div>
            <span className="text-label reveal block mb-5" style={{ color: "var(--ember)" }}>Naša priča</span>
            <h2 className="font-display reveal text-[clamp(1.9rem,3.6vw,2.8rem)] mb-6" style={{ color: "var(--foreground)" }}>
              Dvorište staro koliko i <em className="italic" style={{ color: "var(--ember)" }}>grad</em>
            </h2>
            <p className="reveal mb-4 max-w-[46ch]" style={{ color: "var(--muted-foreground)" }}>
              Teatro se skriva u kamenom dvorištu uz staru crkvu, samo nekoliko koraka od zadarske luke. Ime smo posudili iz kazališnog rječnika — ne zato što smo blizu pozornice, nego zato što vjerujemo da je svaka večera predstava, a svaki tanjur ima svoju ulogu.
            </p>
            <p className="reveal mb-4 max-w-[46ch]" style={{ color: "var(--muted-foreground)" }}>
              Ribu biramo svako jutro na gradskoj ribarnici, jelovnik prati sezonu, a vrata su otvorena od jutra do ponoći — bilo da svratite na kavu ili ostanete do kasno uz čašu vina i tanjur plodova mora.
            </p>
            <p className="reveal font-display italic text-lg" style={{ color: "var(--ember)" }}>
              — tim Teatro Konobe, Zadar
            </p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="galerija" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="reveal mb-14 text-center">
            <span className="text-label block mb-4" style={{ color: "var(--ember)" }}>Galerija</span>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.2rem)]" style={{ color: "var(--foreground)" }}>
              Scene iz <em className="italic" style={{ color: "var(--ember)" }}>dvorišta</em>
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {GALLERY.map((g) => (
              <figure
                key={g.src}
                className={`reveal overflow-hidden rounded-xl ${g.tall ? "row-span-2 h-[220px] md:h-full" : "h-[220px]"} ${
                  g.wide ? "col-span-2" : ""
                }`}
              >
                <img src={img(g.src, 700)} alt={g.alt} className="h-full w-full object-cover" loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section id="kontakt" className="py-24" style={{ background: "var(--card)" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-0 overflow-hidden rounded-2xl md:grid-cols-2" style={{ background: "var(--background)" }}>
          <div className="p-9 md:p-14">
            <span className="text-label reveal block mb-5" style={{ color: "var(--ember)" }}>Posjetite nas</span>
            <h2 className="font-display reveal text-[clamp(1.9rem,3.6vw,2.8rem)] mb-8" style={{ color: "var(--foreground)" }}>
              Tu smo, u <em className="italic" style={{ color: "var(--ember)" }}>starom gradu</em>
            </h2>

            <div className="reveal mb-6">
              <div className="text-label mb-2" style={{ color: "var(--ember)" }}>Adresa</div>
              <p style={{ color: "var(--muted-foreground)" }}>Ul. Jurja Bijankinija 7, 23000 Zadar</p>
            </div>

            <div className="reveal mb-6">
              <div className="text-label mb-2" style={{ color: "var(--ember)" }}>Rezervacije</div>
              <p style={{ color: "var(--muted-foreground)" }}>Stol rezervirajte pozivom.</p>
              <a href="tel:+385957795142" className="font-display text-2xl mt-1 inline-block" style={{ color: "var(--ember)" }}>
                +385 95 779 5142
              </a>
            </div>

            <div className="reveal mb-8">
              <div className="text-label mb-2" style={{ color: "var(--ember)" }}>Radno vrijeme</div>
              <div className="flex justify-between max-w-[280px] border-b border-dotted py-1.5" style={{ borderColor: "var(--surface-line)", color: "var(--foreground)" }}>
                <span>Svaki dan</span><span>09:00 – 24:00</span>
              </div>
            </div>

            <a
              href="tel:+385957795142"
              className="reveal inline-block rounded-full px-8 py-4 text-[0.8rem] uppercase tracking-[0.12em] font-medium"
              style={{ background: "var(--button-primary-bg)", color: "var(--button-primary-fg)" }}
            >
              Rezerviraj stol
            </a>
          </div>
          <div className="reveal min-h-[360px]">
            <iframe
              src="https://maps.google.com/maps?q=Teatro+Konoba,+Ul.+Jurja+Bijankinija+7,+Zadar&output=embed"
              loading="lazy"
              title="Teatro Konoba — Zadar"
              className="h-full w-full min-h-[360px] border-0"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pt-20 pb-9" style={{ background: "var(--ink, #170F0A)" }}>
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-3">
            <div>
              <div className="font-display text-2xl mb-4" style={{ color: "#FBF3E4" }}>
                Teatro <em className="italic" style={{ color: "var(--ember)" }}>Konoba</em>
              </div>
              <p className="max-w-[34ch] text-sm" style={{ color: "rgba(251,243,228,0.62)" }}>
                Konoba u kamenom dvorištu starog Zadra. Dalmatinska i mediteranska kuhinja, svježa riba i večeri koje traju dugo.
              </p>
            </div>
            <div>
              <h4 className="text-label mb-5" style={{ color: "var(--ember)" }}>Izbornik</h4>
              <div className="flex flex-col gap-2.5 text-sm" style={{ color: "rgba(251,243,228,0.62)" }}>
                <a href="#jelovnik" className="hover:text-[var(--ember)]">Jelovnik</a>
                <a href="#prica" className="hover:text-[var(--ember)]">Naša priča</a>
                <a href="#galerija" className="hover:text-[var(--ember)]">Galerija</a>
                <a href="#kontakt" className="hover:text-[var(--ember)]">Kontakt</a>
              </div>
            </div>
            <div>
              <h4 className="text-label mb-5" style={{ color: "var(--ember)" }}>Kontakt</h4>
              <div className="flex flex-col gap-2.5 text-sm" style={{ color: "rgba(251,243,228,0.62)" }}>
                <a href="tel:+385957795142" className="font-display text-lg" style={{ color: "#FBF3E4" }}>+385 95 779 5142</a>
                <p>Ul. Jurja Bijankinija 7, 23000 Zadar</p>
              </div>
            </div>
          </div>
          <div
            className="flex flex-wrap justify-between gap-3 border-t pt-6 text-xs"
            style={{ borderColor: "rgba(251,243,228,0.14)", color: "rgba(251,243,228,0.5)" }}
          >
            <span>© 2026 Teatro Konoba · Zadar</span>
            <span>4.8 ★ TripAdvisor · 531+ recenzija</span>
          </div>
        </div>
      </footer>
    </>
  );
}
