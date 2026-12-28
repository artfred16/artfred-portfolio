import {useEffect} from "react";

type Props = {
  images: string[];
  /** The image to show, or null when the viewer is closed. */
  index: number | null;
  title: string;
  onClose: () => void;
  onIndex: (i: number) => void;
};

/** Full-size view of one gallery image. Esc closes it; the arrow keys move between images. */
export function ImageViewer({images, index, title, onClose, onIndex}: Props) {
  const open = index !== null;
  const many = images.length > 1;

  useEffect(() => {
    if (!open) return;
    const step = (d: number) => onIndex(((index ?? 0) + d + images.length) % images.length);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (many && e.key === "ArrowRight") step(1);
      else if (many && e.key === "ArrowLeft") step(-1);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, index, many, images.length, onClose, onIndex]);

  if (index === null) return null;
  const go = (d: number) => onIndex((index + d + images.length) % images.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title}: image ${index + 1} of ${images.length}`}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
    >
      <img
        src={images[index]}
        alt={`${title} - Image ${index + 1}`}
        className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        type="button"
        aria-label="Close"
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
        onClick={onClose}
      >
        <i className="fas fa-xmark text-xl" />
      </button>
      {many && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={(e) => { e.stopPropagation(); go(-1); }}
          >
            <i className="fas fa-chevron-left" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={(e) => { e.stopPropagation(); go(1); }}
          >
            <i className="fas fa-chevron-right" />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 font-mono text-sm text-white">
            {index + 1} / {images.length}
          </div>
        </>
      )}
    </div>
  );
}
