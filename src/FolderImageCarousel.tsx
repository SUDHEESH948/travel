import { useEffect, useState, type ReactNode } from "react";

type FolderImageCarouselProps = {
  folder: string;
  label: string;
  imageLabel: string;
  children?: ReactNode;
};

export function FolderImageCarousel({ folder, label, imageLabel, children }: FolderImageCarouselProps) {
  const imagePath = `${import.meta.env.BASE_URL}travel/${folder}/`;
  const [images, setImages] = useState<string[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${imagePath}images.json`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : [])
      .then((files: unknown) => {
        if (Array.isArray(files) && files.every((file) => typeof file === "string")) {
          setImages(files);
        }
      })
      .catch(() => {
        // Show the fallback if the image list cannot load.
      });
    return () => controller.abort();
  }, [imagePath]);

  useEffect(() => {
    if (images.length < 2) return;
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % images.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [images.length]);

  if (!images.length) return children;

  return (
    <div className="review-carousel" role="region" aria-label={label}>
      <div className="review-slides">
        {images.map((file, index) => (
          <img
            key={file}
            src={`${imagePath}${encodeURIComponent(file)}`}
            alt={`${imageLabel} ${index + 1}`}
            aria-hidden={index !== active}
            className={index === active ? "is-active" : undefined}
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
}
