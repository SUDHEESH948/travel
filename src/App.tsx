import { useEffect, useState, type FormEvent, type ReactNode } from "react";

type IconName =
  | "arrow"
  | "calendar"
  | "check"
  | "chevron"
  | "clock"
  | "compass"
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
    <a className="logo" href="#home" aria-label="TravelEx Travel and Tours home">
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

const destinations = [
  {
    name: "Switzerland",
    subtitle: "Alpine serenity",
    image:
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1400&q=85",
    className: "destination-large",
  },
  {
    name: "Maldives",
    subtitle: "Ocean bliss",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Dubai",
    subtitle: "Desert luxury",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Bali",
    subtitle: "Island soul",
    image:
      "https://images.unsplash.com/photo-1533669955142-6a73332af4db?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Thailand",
    subtitle: "Tropical wonder",
    image:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Singapore",
    subtitle: "City in a garden",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=85",
    className: "destination-wide",
  },
];

const packages = [
  {
    category: "Honeymoon",
    title: "Maldives Private Escape",
    location: "North Malé Atoll, Maldives",
    duration: "5 nights · 6 days",
    image:
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=1000&q=85",
    tags: ["Overwater villa", "Private transfers"],
  },
  {
    category: "International",
    title: "Swiss Alpine Passage",
    location: "Lucerne & Interlaken",
    duration: "7 nights · 8 days",
    image:
      "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1000&q=85",
    tags: ["Scenic rail", "Boutique stays"],
  },
  {
    category: "Family",
    title: "Bali, At Your Own Pace",
    location: "Ubud & Nusa Dua, Bali",
    duration: "6 nights · 7 days",
    image:
      "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=1000&q=85",
    tags: ["Private guide", "Curated experiences"],
  },
];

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

const reviews = [
  {
    quote:
      "TravelEx understood exactly how we wanted to travel. Every detail felt considered, yet nothing felt over-planned.",
    name: "Aarav & Meera",
    trip: "Maldives · February 2025",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=300&q=85",
  },
  {
    quote:
      "From the first call to our flight home, the team was responsive and genuinely thoughtful. Switzerland was unforgettable.",
    name: "Rohan Kapoor",
    trip: "Switzerland · January 2025",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=85",
  },
];

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All Packages");
  const [review, setReview] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav-shell">
          <Logo />
          <nav className={`desktop-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            {["Home", "Destinations", "Packages", "Services", "About Us"].map((item) => (
              <a
                key={item}
                onClick={() => setMenuOpen(false)}
                href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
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

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-overlay" />
        <FlightPath className="hero-path" />
        <div className="hero-content container">
          <p className="eyebrow eyebrow-light">
            <span /> Your journey starts here
          </p>
          <h1>
            Explore Beyond
            <br />
            <em>Ordinary.</em>
          </h1>
          <p className="hero-copy">
            Discover breathtaking destinations, unforgettable experiences and journeys designed
            around you.
          </p>
          <div className="hero-actions">
            <Button href="#destinations" variant="light">
              Explore Destinations
            </Button>
            <Button href="#enquire" variant="outline">
              Plan Your Trip
            </Button>
          </div>
        </div>
        <div className="scroll-note">
          <span>Scroll to explore</span>
          <i />
        </div>
        <div className="search-wrap container">
          <form className="trip-search" onSubmit={submit}>
            <label>
              <Icon name="map" />
              <span>
                <small>Destination</small>
                <input aria-label="Destination" placeholder="Where do you want to go?" />
              </span>
            </label>
            <label>
              <Icon name="calendar" />
              <span>
                <small>Travel date</small>
                <input aria-label="Travel date" type="date" />
              </span>
            </label>
            <label>
              <Icon name="travellers" />
              <span>
                <small>Travellers</small>
                <select aria-label="Number of travellers" defaultValue="">
                  <option value="" disabled>
                    2 adults
                  </option>
                  <option>1 traveller</option>
                  <option>2 travellers</option>
                  <option>Family of 4</option>
                </select>
              </span>
            </label>
            <button className="search-button">
              Find My Trip <Icon name="arrow" />
            </button>
          </form>
        </div>
      </section>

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
                href="#enquire"
                className={`destination-card ${item.className || ""}`}
                key={item.name}
              >
                <img src={item.image} alt={`${item.name} travel destination`} />
                <span className="destination-shade" />
                <span className="destination-info">
                  <small>{item.subtitle}</small>
                  <strong>{item.name}</strong>
                </span>
                <span className="circle-arrow">
                  <Icon name="arrow" />
                </span>
              </a>
            ))}
          </div>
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
                  key={item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="package-row">
            {packages
              .filter((item) => filter === "All Packages" || item.category === filter)
              .map((item) => (
                <article className="package-card" key={item.title}>
                  <div className="package-image">
                    <img src={item.image} alt={item.title} />
                    <span>{item.category}</span>
                  </div>
                  <div className="package-body">
                    <div className="package-meta">
                      <span>
                        <Icon name="clock" size={16} />
                        {item.duration}
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <p className="location">
                      <Icon name="map" size={17} />
                      {item.location}
                    </p>
                    <div className="package-tags">
                      {item.tags.map((tag) => (
                        <span key={tag}>
                          <Icon name="check" size={14} />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Button href="#enquire" variant="secondary">
                      Enquire Now
                    </Button>
                  </div>
                </article>
              ))}
            {packages.filter((item) => filter === "All Packages" || item.category === filter)
              .length === 0 && (
              <p className="empty-state">
                More handpicked {filter.toLowerCase()} journeys are coming soon. Tell us what you
                have in mind and we’ll create it for you.
              </p>
            )}
          </div>
        </div>
      </section>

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
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=90"
              alt="Traveller overlooking a mountain landscape"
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
            <div className="review-controls">
              <button
                aria-label="Previous testimonial"
                onClick={() => setReview((review - 1 + reviews.length) % reviews.length)}
              >
                <Icon name="arrow" />
              </button>
              <span>
                {String(review + 1).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")}
              </span>
              <button
                aria-label="Next testimonial"
                onClick={() => setReview((review + 1) % reviews.length)}
              >
                <Icon name="arrow" />
              </button>
            </div>
          </div>
          <article className="testimonial-card">
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Icon key={star} name="star" size={17} />
              ))}
            </div>
            <blockquote>“{reviews[review].quote}”</blockquote>
            <div className="reviewer">
              <img src={reviews[review].image} alt="" />
              <span>
                <strong>{reviews[review].name}</strong>
                <small>{reviews[review].trip} · Verified booking</small>
              </span>
            </div>
          </article>
        </div>
      </section>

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
            <a className="whatsapp-link" href="https://wa.me/" target="_blank" rel="noreferrer">
              <Icon name="whatsapp" /> Chat with a travel expert
            </a>
          </div>
          <form className="enquiry-form" onSubmit={submit}>
            <div className="form-top">
              <span>Plan your journey</span>
              <small>We’ll respond within one business day</small>
            </div>
            <div className="field-grid">
              <label>
                <span>Full name</span>
                <input required placeholder="Your name" />
              </label>
              <label>
                <span>Phone number</span>
                <input required type="tel" placeholder="+91 00000 00000" />
              </label>
              <label>
                <span>Email address</span>
                <input required type="email" placeholder="you@email.com" />
              </label>
              <label>
                <span>Preferred destination</span>
                <input placeholder="Where to?" />
              </label>
              <label>
                <span>Travel date</span>
                <input type="date" />
              </label>
              <label>
                <span>Travellers</span>
                <select defaultValue="">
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
                <textarea placeholder="Tell us what would make this journey special..." />
              </label>
            </div>
            <div className="form-actions">
              <button className="form-submit">
                Plan My Journey <Icon name="arrow" />
              </button>
              <a href="https://wa.me/" target="_blank" rel="noreferrer">
                <Icon name="whatsapp" /> WhatsApp
              </a>
            </div>
            {submitted && (
              <p className="success-message">
                <Icon name="check" /> Thank you. Your journey request is ready for our travel
                specialist.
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
              <a href="#" aria-label="Instagram">
                <Icon name="instagram" />
              </a>
              <a href="#" aria-label="LinkedIn">
                <Icon name="linkedin" />
              </a>
            </div>
          </div>
          <div className="footer-links">
            <strong>Explore</strong>
            {["Home", "Destinations", "Packages", "About Us"].map((item) => (
              <a href={`#${item.toLowerCase().replaceAll(" ", "-")}`} key={item}>
                {item}
              </a>
            ))}
          </div>
          <div className="footer-links">
            <strong>Services</strong>
            {["Flight Booking", "Visa Assistance", "Tour Packages", "Travel Insurance"].map(
              (item) => (
                <a href="#services" key={item}>
                  {item}
                </a>
              ),
            )}
          </div>
          <div className="footer-contact">
            <strong>Start a conversation</strong>
            <a href="tel:+910000000000">
              <Icon name="phone" /> +91 00000 00000
            </a>
            <a href="mailto:hello@travelex.com">
              <Icon name="mail" /> hello@travelex.com
            </a>
            <p>
              <Icon name="map" /> India · Journeys worldwide
            </p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2025 TravelEx Travel and Tours. All rights reserved.</span>
          <span>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </span>
        </div>
      </footer>
      <a
        className="floating-whatsapp"
        href="https://wa.me/"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <Icon name="whatsapp" size={25} />
      </a>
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
