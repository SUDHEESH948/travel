import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { CinematicHero, PhotoGallery, ResponsivePhoto } from "./TravelMedia";
import { FolderImageCarousel } from "./FolderImageCarousel";
import { destinations, destinationLink, enquiryLink, experiences, photo, type Destination } from "./travel";

type IconName =
  | "arrow"
  | "calendar"
  | "check"
  | "chevron"
  | "clock"
  | "compass"
  | "facebook"
  | "globe"
  | "headset"
  | "heart"
  | "hotel"
  | "instagram"
  | "linkedin"
  | "mail"
  | "map"
  | "menu"
  | "phone"
  | "plane"
  | "shield"
  | "star"
  | "ticket"
  | "travellers"
  | "visa"
  | "whatsapp"
  | "x";

const paths: Record<IconName, ReactNode> = {
  arrow: (
    <>
      <path d="M5 12h14M14 7l5 5-5 5" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  facebook: (
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </>
  ),
  headset: (
    <>
      <path d="M4 13v-2a8 8 0 0 1 16 0v2" />
      <path d="M4 13h3v6H5a1 1 0 0 1-1-1v-5ZM20 13h-3v6h2a1 1 0 0 0 1-1v-5ZM17 19c0 1.1-2.2 2-5 2" />
    </>
  ),
  heart: (
    <path d="M20.8 8.6c0 5.4-8.8 10.2-8.8 10.2S3.2 14 3.2 8.6A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.8 1.9Z" />
  ),
  hotel: (
    <>
      <path d="M4 21V5h12v16M16 9h4v12M8 9h4M8 13h4M8 17h4M2 21h20" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  linkedin: (
    <>
      <path d="M7 9v10M7 5v.01M11 19v-6a4 4 0 0 1 8 0v6M11 9v10" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  map: (
    <>
      <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
      <path d="M9 3v15M15 6v15" />
    </>
  ),
  menu: (
    <>
      <path d="M4 8h16M4 16h16" />
    </>
  ),
  phone: (
    <path d="M7.6 3h2.7l1.3 4-2.1 1.5a15 15 0 0 0 6 6l1.5-2.1 4 1.3v2.7a4 4 0 0 1-4.3 4A14.8 14.8 0 0 1 3.6 7.3 4 4 0 0 1 7.6 3Z" />
  ),
  plane: <path d="m21 16-8-3v5l2 2v1l-3-1-3 1v-1l2-2v-5l-8 3v-2l8-5V5a1 1 0 0 1 2 0v4l8 5v2Z" />,
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.6 2.8 8.5 7 10 4.2-1.5 7-5.4 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,
  ticket: (
    <>
      <path d="M4 7a2 2 0 1 0 0 4v6h16v-6a2 2 0 1 0 0-4V5H4v2Z" />
      <path d="M9 5v12" />
    </>
  ),
  travellers: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0M16 4a3 3 0 0 1 0 6M18 13a5 5 0 0 1 3 5" />
    </>
  ),
  visa: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 9h4M7 13h2M15 9h2M15 13h2" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 21l1.7-4.7a8.5 8.5 0 1 1 15.8-4.6Z" />
      <path d="M8 7.8c.3 4 4.2 7.5 8.1 8" />
    </>
  ),
  x: (
    <>
      <path d="M6 6l12 12M18 6 6 18" />
    </>
  ),
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function Logo() {
  return (
    <a className="logo" href="./#home" aria-label="TravelEx Travel and Tours home">
      <img src={`${import.meta.env.BASE_URL}travelex-logo-light.png`} alt="" width={538} height={147} />
    </a>
  );
}

function Button({
  children,
  href = "#enquire",
  variant = "primary",
  icon = true,
}: {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "light" | "outline";
  icon?: boolean;
}) {
  return (
    <a className={`button button-${variant}`} href={href}>
      {children}
      {icon && <Icon name="arrow" size={18} />}
    </a>
  );
}

const services: { icon: IconName; title: string; copy: string }[] = [
  {
    icon: "ticket",
    title: "Flight Ticket Booking",
    copy: "Seamless bookings and competitive fares, worldwide.",
  },
  {
    icon: "visa",
    title: "Visa Assistance",
    copy: "Clear guidance through every document and deadline.",
  },
  {
    icon: "globe",
    title: "International Tours",
    copy: "Thoughtful journeys across extraordinary borders.",
  },
  { icon: "map", title: "Domestic Tours", copy: "Discover remarkable escapes closer to home." },
  {
    icon: "hotel",
    title: "Hotel Reservations",
    copy: "Handpicked stays for every style of traveller.",
  },
  { icon: "heart", title: "Honeymoon Packages", copy: "Intimate escapes designed for two." },
  {
    icon: "shield",
    title: "Travel Insurance",
    copy: "Travel confidently with trusted protection.",
  },
  {
    icon: "compass",
    title: "Custom Holiday Planning",
    copy: "Every detail shaped entirely around you.",
  },
];

const params = new URLSearchParams(window.location.search);
const destination = destinations.find((item) => item.id === params.get("destination"));
const selectedPackage = destination?.packageName === params.get("package") ? destination?.packageName : undefined;
const navItems = [["Home", "home"], ["Destinations", "destinations"], ["Packages", "packages"], ["Services", "services"], ["About Us", "about-us"], ["Gallery", "gallery"]];

function DestinationOptions() {
  return (
    <>
      <option value="" disabled>Select a destination</option>
      {destinations.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
    </>
  );
}

function PackageCard({ item }: { item: Destination }) {
  return (
    <article className="package-card">
      <div className="package-image">
        <ResponsivePhoto id={item.id} role="package" alt={packageAlt[item.id]} width={1200} height={800} sizes="(max-width: 767px) 84vw, (max-width: 1024px) 48vw, 420px" />
        <span>{item.category}</span>
      </div>
      <div className="package-body">
        <div className="package-meta"><span><Icon name="clock" size={16} /> {item.duration} suggested</span></div>
        <h3>{item.packageName}</h3>
        <p className="location"><Icon name="map" size={17} /> {item.highlights.join(" · ")}</p>
        <p className="package-activities">{item.activities[0]}.</p>
        <div className="package-tags" aria-label="Suggested inclusions">
          {item.tags.map((tag) => <span key={tag}><Icon name="check" size={14} />{tag}</span>)}
        </div>
        <Button href={enquiryLink(item.id, item.packageName)} variant="secondary">Enquire Now</Button>
      </div>
    </article>
  );
}

const packageAlt = {
  lakshadweep: "Beach scenery on Bangaram Island",
  thailand: "The coast at Ao Nang, Krabi",
  maldives: "Beach and lagoon at a Maldives island resort",
  malaysia: "Beach resort setting in Langkawi",
  bali: "Private pool villa in Bali",
  kashmir: "A houseboat on Dal Lake in Srinagar",
};

const relatedDestinations = {
  lakshadweep: ["maldives", "thailand"],
  thailand: ["malaysia", "bali"],
  maldives: ["lakshadweep", "bali"],
  malaysia: ["thailand", "bali"],
  bali: ["thailand", "maldives"],
  kashmir: ["lakshadweep", "thailand"],
};

function DestinationDetails({ item }: { item: Destination }) {
  const related = destinations.filter((other) => relatedDestinations[item.id].includes(other.id));
  return (
    <>
      <section className="detail-banner" id="home">
        <ResponsivePhoto id={item.id} role="banner" alt={bannerAlt[item.id]} width={1600} height={1000} sizes="100vw" priority />
        <div className="hero-overlay" />
        <div className="container detail-heading">
          <a href="./#destinations">← All destinations</a>
          <h1>{item.name}</h1>
          <p>{item.intro}</p>
          <Button variant="light">Plan a {item.name} Trip</Button>
        </div>
      </section>
      <section className="section detail-section" id="destinations">
        <div className="container">
          <div className="section-heading"><h2>Explore <em>{item.name}.</em></h2><p className="heading-copy">{item.overview}</p></div>
          <h3>Popular attractions</h3>
          <div className="detail-attractions">
            {item.attractions.map(([name, description], index) => (
              <article key={name}>
                <ResponsivePhoto id={item.id} role={`attraction-${index + 1}`} alt={`${name}, ${item.name}`} width={900} height={650} sizes="(max-width: 767px) 94vw, 32vw" />
                <h4>{name}</h4>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className="detail-guide">
            <article><h3>Things to do</h3><ul>{item.activities.map((activity) => <li key={activity}>{activity}</li>)}</ul></article>
            <article><h3>Suggested itinerary</h3><ol>{item.itinerary.map((day) => <li key={day}>{day}</li>)}</ol></article>
            <article><h3>Best time to visit</h3><p>{item.season}</p></article>
            <article><h3>Where to stay</h3><p>{item.stay}</p></article>
            <article><h3>Suggested inclusions</h3><ul>{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></article>
            <article><h3>Typical exclusions</h3><p>Flights, insurance, personal expenses, optional upgrades and meals or activities outside your agreed itinerary.</p></article>
          </div>
        </div>
      </section>
      <PhotoGallery destination={item} />
      <section className="section package-section" id="packages">
        <div className="container">
          <div className="section-heading"><h2>Related <em>Packages.</em></h2></div>
          <div className="package-row">
            {[item, ...related].map((option) => <PackageCard item={option} key={option.id} />)}
          </div>
        </div>
      </section>
    </>
  );
}

const bannerAlt = {
  lakshadweep: "Aerial view of Agatti and its lagoon",
  thailand: "A sheltered lagoon among limestone cliffs in Krabi",
  maldives: "A sandbank and blue water in the Maldives",
  malaysia: "The coast at Tanjung Rhu, Langkawi",
  bali: "The steep coast above Diamond Beach, Bali",
  kashmir: "A mountain landscape near Sonamarg",
};

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All Packages");
  const [draftLink, setDraftLink] = useState("");
  const [findDestination, setFindDestination] = useState("");
  const [findDate, setFindDate] = useState("");
  const [findTravellers, setFindTravellers] = useState("");
  const [preferred, setPreferred] = useState(destination?.id ?? "");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (destination) {
      document.title = `${destination.name} Travel Guide & Packages | TravelEx`;
      document.querySelector('meta[name="description"]')?.setAttribute("content", destination.intro);
      document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
      document.querySelector('meta[property="og:description"]')?.setAttribute("content", destination.intro);
      document.querySelector('meta[property="og:image"]')?.setAttribute("content", photo(destination.id, "banner"));
    }
    if (window.location.hash) {
      window.requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView());
    }
  }, []);

  const findTrip = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPreferred(destinations.find((item) => item.id === findDestination)?.id ?? "");
    setTravelDate(findDate);
    setTravellers(findTravellers);
    window.location.hash = "enquire";
    document.getElementById("enquire")?.scrollIntoView();
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = destinations.find((item) => item.id === data.get("destination"))?.name;
    const fields = [
      ["Full name", data.get("name")], ["Phone", data.get("phone")], ["Email", data.get("email")],
      ["Destination", name], ["Package", data.get("destination") === destination?.id ? selectedPackage : undefined],
      ["Travel date", data.get("date")],
      ["Travellers", data.get("travellers")], ["Requirements", data.get("requirements")],
    ];
    const body = fields.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\n");
    setDraftLink(`mailto:hello@travelex.com?subject=${encodeURIComponent(`${name ?? "Travel"} enquiry`)}&body=${encodeURIComponent(body)}`);
  };

  return (
    <main>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav-shell">
          <Logo />
          <nav className={`desktop-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            {navItems.map(([item, target]) => (
              <a
                key={item}
                onClick={() => setMenuOpen(false)}
                href={`./#${target}`}
              >
                {item}
              </a>
            ))}
            <span className="mobile-plan">
              <Button href="#enquire">Plan My Trip</Button>
            </span>
          </nav>
          <span className="nav-action">
            <Button href="#enquire" variant="light">
              Plan My Trip
            </Button>
          </span>
          <button
            className="menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "x" : "menu"} size={25} />
          </button>
        </div>
      </header>

      {destination ? <DestinationDetails item={destination} /> : <>
      <CinematicHero>
        <div className="search-wrap container">
          <form className="trip-search" onSubmit={findTrip}>
            <label>
              <Icon name="map" />
              <span>
                <small>Destination</small>
                <select aria-label="Destination" required value={findDestination} onChange={(event) => setFindDestination(event.target.value)}><DestinationOptions /></select>
              </span>
            </label>
            <label>
              <Icon name="calendar" />
              <span>
                <small>Travel date</small>
                <input aria-label="Travel date" type="date" value={findDate} onChange={(event) => setFindDate(event.target.value)} />
              </span>
            </label>
            <label>
              <Icon name="travellers" />
              <span>
                <small>Travellers</small>
                <select aria-label="Number of travellers" value={findTravellers} onChange={(event) => setFindTravellers(event.target.value)}>
                  <option value="">Select travellers</option>
                  <option value="1">1 traveller</option>
                  <option value="2">2 travellers</option>
                  <option value="3–4">Family of 4</option>
                  <option value="5+">5 or more</option>
                </select>
              </span>
            </label>
            <button className="search-button">
              Find My Trip <Icon name="arrow" />
            </button>
          </form>
        </div>
      </CinematicHero>

      <section className="section destinations-section" id="destinations">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                <span /> Discover the world
              </p>
              <h2>
                Your Next Adventure
                <br />
                <em>Awaits.</em>
              </h2>
            </div>
            <p className="heading-copy">
              From timeless landscapes to vibrant cities, explore places that stay with you long
              after you return.
            </p>
          </div>
          <div className="destination-grid">
            {destinations.map((item) => (
              <a
                href={destinationLink(item.id)}
                className="destination-card"
                key={item.name}
              >
                <ResponsivePhoto id={item.id} role="card" alt={item.cardAlt} width={800} height={1000} sizes="(max-width: 767px) 82vw, (max-width: 1024px) 48vw, 420px" />
                <span className="destination-shade" />
                <span className="destination-info">
                  <strong>{item.name}</strong>
                  <span className="destination-description">{item.intro}</span>
                  <small>{item.highlights.join(" · ")}</small>
                  <span className="destination-cta">Explore Destination <span aria-hidden="true">↗</span></span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section happy-customers-section" aria-labelledby="happy-customers">
        <div className="container">
          <div className="section-heading">
            <h2 id="happy-customers">Happy <em>Customers</em></h2>
          </div>
          <FolderImageCarousel folder="happy-customers" label="Customer photos" imageLabel="Customer photo" batchSize={6} />
        </div>
      </section>

      <section className="section package-section" id="packages">
        <div className="container">
          <p className="eyebrow">
            <span /> Curated for you
          </p>
          <div className="section-heading package-heading">
            <h2>
              Extraordinary Journeys,
              <br />
              <em>Thoughtfully Planned.</em>
            </h2>
            <div className="filters" role="group" aria-label="Filter packages">
              {["All Packages", "International", "Domestic", "Honeymoon", "Family"].map((item) => (
                <button
                  className={filter === item ? "active" : ""}
                  aria-pressed={filter === item}
                  key={item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="package-row">
            {destinations.filter((item) => filter === "All Packages" || item.category === filter)
              .map((item) => <PackageCard item={item} key={item.id} />)}
          </div>
        </div>
      </section>

      <section className="section experiences-section" id="experiences">
        <div className="container">
          <div className="section-heading"><h2>Travel for the <em>Experience.</em></h2></div>
          <div className="experience-grid">
            {experiences.map((experience) => (
              <a key={experience.name} href={destinationLink(experience.id)}>
                <ResponsivePhoto id={experience.id} role={experience.role} alt={experience.alt} width={800} height={800} sizes="(max-width: 1024px) 48vw, 310px" />
                <span>{experience.name} <i aria-hidden="true">↗</i></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <PhotoGallery />

      <section className="section services-section" id="services">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                <span /> Travel, made effortless
              </p>
              <h2>
                Everything You Need
                <br />
                <em>to Explore.</em>
              </h2>
            </div>
            <p className="heading-copy">
              From the first idea to the journey home, our specialists handle every detail with
              care.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="service-icon">
                  <Icon name={service.icon} size={27} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <a href="#enquire" aria-label={`Learn about ${service.title}`}>
                  <Icon name="arrow" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-section" id="about-us">
        <div className="container about-grid">
          <div className="about-image">
            <ResponsivePhoto id="bali" role="about"
              alt="Terraced green rice fields in Bali"
              width={900} height={1050} sizes="(max-width: 767px) 94vw, 50vw"
            />
            <div className="experience-badge">
              <strong>12+</strong>
              <span>
                Years of crafting
                <br />
                remarkable journeys
              </span>
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">
              <span /> This is TravelEx
            </p>
            <h2>
              More Than Travel.
              <br />
              <em>Meaningful Experiences.</em>
            </h2>
            <p>
              At TravelEx, we believe every journey should be as unique as the traveller. From
              peaceful escapes to exciting adventures, we help you plan memorable experiences with
              confidence.
            </p>
            <blockquote>
              “We don’t just plan where you go. We consider how you want to feel when you get
              there.”
            </blockquote>
            <Button href="#why-us">Discover TravelEx</Button>
          </div>
        </div>
      </section>

      <section className="why-section" id="why-us">
        <FlightPath className="why-path" />
        <div className="container">
          <div className="why-heading">
            <p className="eyebrow eyebrow-light">
              <span /> The TravelEx difference
            </p>
            <h2>
              Travel With Confidence.
              <br />
              <em>Return With Stories.</em>
            </h2>
          </div>
          <div className="why-grid">
            {[
              [
                "compass",
                "Personalized Travel Planning",
                "Journeys shaped around your pace, passions and possibilities.",
              ],
              [
                "check",
                "Transparent Pricing",
                "Clear, honest recommendations with no hidden surprises.",
              ],
              [
                "ticket",
                "Hassle-Free Booking",
                "One dedicated team coordinating every moving part.",
              ],
              [
                "headset",
                "Dedicated Assistance",
                "Real support before, during and after your journey.",
              ],
            ].map(([icon, title, copy], index) => (
              <article className="why-card" key={title}>
                <span className="why-num">0{index + 1}</span>
                <Icon name={icon as IconName} size={29} />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="container testimonial-grid">
          <div className="testimonial-intro">
            <p className="eyebrow">
              <span /> Traveller stories
            </p>
            <h2>
              Stories From
              <br />
              <em>Our Travellers.</em>
            </h2>
          </div>
          <FolderImageCarousel folder="rewive" label="Traveller review images" imageLabel="Traveller review">
            <article className="testimonial-card">
              <div className="stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Icon key={star} name="star" size={17} />
                ))}
              </div>
              <blockquote>“TravelEx understood exactly how we wanted to travel. Every detail felt considered, yet nothing felt over-planned.”</blockquote>
              <div className="reviewer">
                <span>
                  <strong>Aarav & Meera</strong>
                  <small>Maldives · February 2025</small>
                </span>
              </div>
            </article>
          </FolderImageCarousel>
        </div>
      </section>

      </>}

      <section className="enquiry-section" id="enquire">
        <div className="enquiry-bg" />
        <div className="container enquiry-grid">
          <div className="enquiry-copy">
            <p className="eyebrow eyebrow-light">
              <span /> Your story starts here
            </p>
            <h2>
              Where Would You
              <br />
              Like to Go <em>Next?</em>
            </h2>
            <p>
              Share your travel dreams. One of our specialists will craft a journey that feels
              entirely yours.
            </p>
            <a className="enquiry-contact-link" href="mailto:hello@travelex.com">
              <Icon name="mail" /> Email a travel specialist
            </a>
          </div>
          <form className="enquiry-form" onSubmit={submit} onChange={() => setDraftLink("")}>
            <div className="form-top">
              <span>Plan your journey</span>
              {selectedPackage && preferred === destination?.id && <small>{selectedPackage}</small>}
            </div>
            <div className="field-grid">
              <label>
                <span>Full name</span>
                <input name="name" autoComplete="name" required placeholder="Your name" />
              </label>
              <label>
                <span>Phone number</span>
                <input name="phone" autoComplete="tel" required type="tel" placeholder="Your phone number" />
              </label>
              <label>
                <span>Email address</span>
                <input name="email" autoComplete="email" required type="email" placeholder="you@email.com" />
              </label>
              <label>
                <span>Preferred destination</span>
                <select name="destination" required value={preferred} onChange={(event) => setPreferred(event.target.value as typeof preferred)}><DestinationOptions /></select>
              </label>
              <label>
                <span>Travel date</span>
                <input name="date" type="date" value={travelDate} onChange={(event) => setTravelDate(event.target.value)} />
              </label>
              <label>
                <span>Travellers</span>
                <select name="travellers" value={travellers} onChange={(event) => setTravellers(event.target.value)}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option>1</option>
                  <option>2</option>
                  <option>3–4</option>
                  <option>5+</option>
                </select>
              </label>
              <label className="field-wide">
                <span>Additional requirements</span>
                <textarea name="requirements" placeholder="Tell us what would make this journey special..." />
              </label>
            </div>
            <div className="form-actions">
              <button className="form-submit">
                Prepare Enquiry <Icon name="arrow" />
              </button>
            </div>
            {draftLink && (
              <p className="success-message" role="status">
                Your enquiry is ready. <a href={draftLink}>Open it in your email app to send.</a>
              </p>
            )}
          </form>
        </div>
      </section>

      <footer>
        <div className="container footer-top">
          <div className="footer-brand">
            <Logo />
            <p>
              Thoughtful journeys. Remarkable places.
              <br />
              Stories that stay with you.
            </p>
            <div className="socials">
              <a
                href="https://www.instagram.com/travelex_kannur/"
                target="_blank"
                rel="noreferrer"
                aria-label="TravelEx on Instagram"
              >
                <Icon name="instagram" />
              </a>
              <a
                href="https://www.facebook.com/TravelExTravelandTours/"
                target="_blank"
                rel="noreferrer"
                aria-label="TravelEx on Facebook"
              >
                <Icon name="facebook" />
              </a>
              <a
                href="https://wa.me/919567488200"
                target="_blank"
                rel="noreferrer"
                aria-label="Chat with TravelEx on WhatsApp"
              >
                <Icon name="whatsapp" />
              </a>
            </div>
          </div>
          <div className="footer-links">
            <strong>Explore</strong>
            {navItems.map(([item, target]) => (
              <a href={`./#${target}`} key={item}>
                {item}
              </a>
            ))}
          </div>
          <div className="footer-links">
            <strong>Services</strong>
            {["Flight Booking", "Visa Assistance", "Tour Packages", "Travel Insurance"].map(
              (item) => (
                <a href="./#services" key={item}>
                  {item}
                </a>
              ),
            )}
          </div>
          <div className="footer-contact">
            <strong>Start a conversation</strong>
            <a href="tel:+919567488200">
              <Icon name="phone" /> +91 95674 88200
            </a>
            <a href="mailto:hello@travelex.com">
              <Icon name="mail" /> hello@travelex.com
            </a>
            <a
              href="https://share.google/R7VRAf64IOsXaftL3"
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="map" /> Taliparamba, Kannur · Google Profile
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2025 TravelEx Travel and Tours. All rights reserved.</span>
          <span>
            <a href="/travel/photo-credits.html">Photo credits</a>
          </span>
        </div>
      </footer>
      <div className="floating-actions" aria-label="Quick social and chat links">
        <a
          className="floating-social floating-instagram"
          href="https://www.instagram.com/travelex_kannur/"
          target="_blank"
          rel="noreferrer"
          aria-label="TravelEx on Instagram"
        >
          <Icon name="instagram" size={26} />
        </a>
        <a
          className="floating-social floating-facebook"
          href="https://www.facebook.com/TravelExTravelandTours/"
          target="_blank"
          rel="noreferrer"
          aria-label="TravelEx on Facebook"
        >
          <Icon name="facebook" size={26} />
        </a>
        <a
          className="floating-whatsapp"
          href="https://wa.me/919567488200"
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <Icon name="whatsapp" size={30} />
        </a>
      </div>
    </main>
  );
}

function FlightPath({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 600 320" fill="none" aria-hidden="true">
      <path
        d="M12 275C104 261 111 177 198 192c70 12 60 94 131 88 81-7 60-141 152-143 54-1 72 35 107 20"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="7 9"
      />
      <path d="m484 131 15 5-11 11 1-8-5-8Z" fill="currentColor" />
    </svg>
  );
}

export default App;
