import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {GALLERY_PHOTOS, type GalleryPhoto} from '../data/restaurantData';
import {FoodImage} from './FoodImage';

const GALLERY_FILTERS: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Restaurant Interior',
  'Dining Experience',
  'Delicious Food',
  'Special Dishes',
];

export function GallerySection() {
  const [filter, setFilter] = useState<'All' | GalleryPhoto['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    filter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <section id="gallery" className="border-t border-[#D4A853]/10 bg-[#0B0A09] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#D4A853] uppercase">
              Atmosphere &amp; Cuisine
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5EFE6] text-balance sm:text-4xl lg:text-5xl">
              Gallery
            </h2>
            <p className="mt-3 text-base text-[#B8AFA2]">
              Inside our Lucknow dining room—warm architectural tones, open kitchen craft, and
              signature plates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Gallery Categories">
            {GALLERY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => {
                  setFilter(cat);
                  setLightboxIndex(null);
                }}
                className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 ${
                  filter === cat
                    ? 'bg-[#D4A853] text-[#0B0A09]'
                    : 'border border-[#D4A853]/20 bg-[#15110E] text-[#CFC6B8] hover:border-[#D4A853]/50 hover:text-[#F5EFE6]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`View larger image: ${photo.title}`}
              className={`group relative overflow-hidden border border-[#D4A853]/15 bg-[#15110E] text-left focus-visible:outline-2 focus-visible:outline-[#D4A853] ${
                filter === 'All' && photo.span === 'wide' ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="aspect-[16/10] h-full w-full overflow-hidden">
                <FoodImage
                  src={photo.image}
                  title={photo.title}
                  alt={`${photo.title} — ${photo.caption}`}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              {/* Contrast Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0A09]/90 via-[#0B0A09]/25 to-transparent"
              />

              <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-[#D4A853] uppercase">
                    {photo.category}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#F5EFE6]">
                    {photo.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#CFC6B8] sm:text-sm">
                    {photo.caption}
                  </p>
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D4A853]/40 bg-[#0B0A09]/70 text-[#E8C57B] transition-colors group-hover:bg-[#D4A853] group-hover:text-[#0B0A09]">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0A09]/95 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-4xl border border-[#D4A853]/30 bg-[#14100E]">
            <div className="flex items-center justify-between border-b border-[#D4A853]/15 px-5 py-3.5">
              <div>
                <p className="text-xs tracking-[0.14em] text-[#D4A853] uppercase">
                  {activePhoto.category}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#F5EFE6]">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="flex h-10 w-10 items-center justify-center border border-[#D4A853]/25 text-[#F5EFE6] hover:border-[#D4A853] hover:text-[#D4A853]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#0B0A09]">
              <FoodImage
                src={activePhoto.image}
                title={activePhoto.title}
                alt={activePhoto.caption}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-[#D4A853]/15 px-5 py-4">
              <p className="text-sm text-[#CFC6B8]">{activePhoto.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                    )
                  }
                  aria-label="Previous photo"
                  className="flex h-10 w-10 items-center justify-center border border-[#D4A853]/25 text-[#F5EFE6] hover:border-[#D4A853] hover:text-[#D4A853]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)}
                  aria-label="Next photo"
                  className="flex h-10 w-10 items-center justify-center border border-[#D4A853]/25 text-[#F5EFE6] hover:border-[#D4A853] hover:text-[#D4A853]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
