import { useEffect, useState, type ReactNode } from "react";

const reviewPath = `${import.meta.env.BASE_URL}travel/rewive/`;

export function ReviewCarousel({ children }: { children: ReactNode }) {
  const [images, setImages] = useState<string[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${reviewPath}images.json`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : [])
      .then((files: unknown) => {
        if (Array.isArray(files) && files.every((file) => typeof file === "string")) {
          setImages(files);
        }
      })
      .catch(() => {
        // Keep the text testimonial available if the image list cannot load.
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (images.length < 2) return;
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % images.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [images.length]);

  if (!images.length) return children;

  return (
    <div className="review-carousel" role="region" aria-label="Traveller review images">
      <div className="review-slides">
        {images.map((file, index) => (
          <img
            key={file}
            src={`${reviewPath}${encodeURIComponent(file)}`}
            alt={`Traveller review ${index + 1}`}
            aria-hidden={index !== active}
            className={index === active ? "is-active" : undefined}
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
}
