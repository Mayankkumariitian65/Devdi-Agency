import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function GalleryLightbox({ items, activeIndex, onClose, onChangeIndex }) {
  const touchStartX = useRef(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || !activeItem) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery viewer: ${activeItem.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050414]/92 p-4 backdrop-blur-lg"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const diff = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(diff) > 45) {
          if (diff < 0) onChangeIndex((activeIndex + 1) % items.length);
          else onChangeIndex((activeIndex - 1 + items.length) % items.length);
        }
        touchStartX.current = null;
      }}
    >
      <div
        className="relative flex w-full max-w-4xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex w-full items-center justify-between text-xs text-[#B9B5CC]">
          <span className="font-mono-code">
            {activeItem.slot} / {String(items.length).padStart(2, '0')} — {activeItem.category}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#09071A] text-white hover:border-[#35B8FF] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="devdi-glass relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-3xl">
          {activeItem.src ? (
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center justify-center p-8 text-center">
              <div
                className="mb-4 h-24 w-24 rounded-3xl border border-white/20 bg-white/5 rotate-12"
                style={{ boxShadow: `0 0 40px ${activeItem.accent}40` }}
                aria-hidden="true"
              />
              <p className="font-display text-2xl font-bold text-white">{activeItem.title}</p>
              <p className="mt-2 font-mono-code text-xs text-[#B9B5CC]">
                Configurable Gallery Slot {activeItem.slot} in src/data/gallery.js
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#050414]/80 text-white hover:border-[#35B8FF] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next image"
            className="absolute right-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#050414]/80 text-white hover:border-[#35B8FF] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
