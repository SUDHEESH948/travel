import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { destinations, destinationLink, photo, type Destination, type DestinationId } from "./travel";
import { galleryPhotos } from "./travel-photos";

export function ResponsivePhoto({ id, role, alt, width, height, sizes, priority = false }: {
  id: DestinationId;
  role: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
}) {
  return <img src={photo(id, role)}
    srcSet={`${photo(id, role + "-small")} ${Math.floor(width / 2)}w, ${photo(id, role)} ${width}w`}
    sizes={sizes} alt={alt} width={width} height={height}
    loading={priority ? "eager" : "lazy"} decoding={priority ? "auto" : "async"}
    fetchPriority={priority ? "high" : undefined} />;
}

const wrap = (index: number, count: number) => (index + count) % count;

function useSwipe(onSwipe: (direction: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart(event: TouchEvent) {
      if ((event.target as HTMLElement).closest("button, a, input, select")) return;
      start.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    },
    onTouchEnd(event: TouchEvent) {
      if (!start.current) return;
      const x = event.changedTouches[0].clientX - start.current.x;
      const y = event.changedTouches[0].clientY - start.current.y;
      start.current = null;
      if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.3) onSwipe(x < 0 ? 1 : -1);
    },
    onTouchCancel() { start.current = null; },
  };
}

function HeroPhoto({ destination, first, onLoad, onError }: {
  destination: Destination;
  first: boolean;
  onLoad: (image: HTMLImageElement) => void;
  onError: () => void;
}) {
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={photo(destination.id, "hero-mobile")} />
      <source media="(max-width: 1024px)" srcSet={photo(destination.id, "hero-tablet")} />
      <img src={photo(destination.id, "hero")} alt={destination.heroAlt}
        width="1920" height="1080" fetchPriority={first ? "high" : "low"}
        onLoad={(event) => onLoad(event.currentTarget)} onError={onError} />
    </picture>
  );
}

export function CinematicHero({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [requested, setRequested] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set());
  const [failed, setFailed] = useState<Set<number>>(() => new Set());
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [visible, setVisible] = useState(!document.hidden);
  const activeReady = loaded.has(active);
  const next = wrap(active + 1, destinations.length);
  const move = (direction: number) => setRequested(wrap(active + direction, destinations.length));
  const swipe = useSwipe(move);

  useEffect(() => {
    const visibility = () => setVisible(!document.hidden);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motion = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    document.addEventListener("visibilitychange", visibility);
    preference.addEventListener("change", motion);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      preference.removeEventListener("change", motion);
    };
  }, []);

  useEffect(() => {
    if (requested === active || !loaded.has(requested)) return;
    const frame = window.requestAnimationFrame(() => {
      setPrevious(active);
      setActive(requested);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [active, loaded, requested]);

  useEffect(() => {
    if (reducedMotion || !visible || !activeReady) return;
    const timer = window.setTimeout(() => {
      for (let offset = 1; offset < destinations.length; offset += 1) {
        const index = wrap(active + offset, destinations.length);
        if (!failed.has(index)) { setRequested(index); break; }
      }
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [active, activeReady, failed, reducedMotion, visible]);

  return (
    <section className="hero cinematic-hero" id="home" aria-label="Featured destinations" {...swipe}>
      <div className="hero-stage">
        {destinations.map((destination, index) => {
          const current = index === active;
          const leaving = index === previous;
          return (
            <div className={`cinematic-slide ${current ? "is-current" : leaving ? "is-leaving" : ""}`}
              key={destination.id} aria-hidden={!current} inert={!current}>
              {(current || leaving || index === next || index === requested || loaded.has(index)) && (
                <HeroPhoto destination={destination} first={index === 0} onLoad={(image) => {
                  void image.decode().catch(() => undefined).then(() => {
                    setLoaded((items) => items.has(index) ? items : new Set(items).add(index));
                  });
                }} onError={() => setFailed((items) => items.has(index) ? items : new Set(items).add(index))} />
              )}
              <div className="hero-overlay" />
              <div className="hero-content container">
                <p className="eyebrow eyebrow-light"><span /> {destination.name}</p>
                {index === 0 ? <h1>{destination.headline}</h1> : <h2>{destination.headline}</h2>}
                <p className="hero-copy">{destination.intro}</p>
                <div className="hero-actions">
                  <a className="button button-light" href={destinationLink(destination.id)}>Explore {destination.name} <span aria-hidden="true">↗</span></a>
                  <a className="button button-outline" href="#enquire">Plan Your Trip</a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="container hero-controls">
        <div className="hero-progress" role="group" aria-label="Choose a destination slide">
          {destinations.map((destination, index) => (
            <button key={destination.id} type="button" aria-label={destination.name}
              aria-current={index === active ? "true" : undefined}
              disabled={failed.has(index)} onClick={() => setRequested(index)}><span /></button>
          ))}
        </div>
      </div>
      {children}
    </section>
  );
}

export function PhotoGallery({ destination }: { destination?: Destination }) {
  const [filter, setFilter] = useState<DestinationId | "all">(destination?.id ?? "all");
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const photos = galleryPhotos.filter((image) => filter === "all" || image.id === filter);
  const selected = open === null ? undefined : photos[open];
  const move = (direction: number) => setOpen((index) => index === null ? null : wrap(index + direction, photos.length));
  const swipe = useSwipe(move);

  useEffect(() => {
    const modal = dialog.current;
    if (selected && modal && !modal.open) modal.showModal();
  }, [selected]);

  return (
    <section className="section photo-section" id="gallery">
      <div className="container">
        <div className="section-heading">
          <h2>{destination ? `${destination.name} in` : "Places in"} <em>Pictures.</em></h2>
          {!destination && <div className="filters gallery-filters" role="group" aria-label="Filter photographs">
            <button className={filter === "all" ? "active" : ""} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All</button>
            {destinations.map(({ id, name }) => (
              <button key={id} className={filter === id ? "active" : ""} aria-pressed={filter === id}
                onClick={() => setFilter(id)}>{name}</button>
            ))}
          </div>}
        </div>
        <div className="photo-masonry">
          {photos.map((image, index) => (
            <button className="photo-tile" key={`${image.id}/${image.role}`} onClick={() => setOpen(index)}
              aria-label={`Enlarge photo: ${image.alt}`}>
              <ResponsivePhoto {...image} sizes="(max-width: 1024px) 48vw, (max-width: 1400px) 32vw, 420px" />
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="photo-lightbox" aria-label="Photo viewer" onClose={() => setOpen(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }} {...swipe}>
        {selected && <>
          <button className="lightbox-close" aria-label="Close photo viewer" onClick={() => dialog.current?.close()}>×</button>
          <button className="lightbox-previous" aria-label="Previous photo" onClick={() => move(-1)}>←</button>
          <figure>
            <img src={photo(selected.id, selected.role)} alt={selected.alt} />
            <figcaption>{selected.alt} <span>{(open ?? 0) + 1} / {photos.length}</span></figcaption>
          </figure>
          <button className="lightbox-next" aria-label="Next photo" onClick={() => move(1)}>→</button>
        </>}
      </dialog>
    </section>
  );
}
