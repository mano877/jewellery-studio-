import { useRef, useState } from 'react';

export interface GalleryImage {
  src: string;
  alt: string;
  /** Show a magnified crop of the image (used for a "detail" view of the same photo). */
  zoom?: boolean;
}

function GalleryImg({ image, eager }: { image: GalleryImage; eager?: boolean }) {
  return (
    <img
      src={image.src}
      alt={image.alt}
      width={1000}
      height={1250}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`aspect-[4/5] h-full w-full object-cover ${image.zoom ? 'scale-[1.7]' : ''}`}
    />
  );
}

export function ProductGallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);

  const onScroll = () => {
    const el = scroller.current;
    if (el) setActive(Math.round(el.scrollLeft / el.clientWidth));
  };
  const goTo = (i: number) => {
    const el = scroller.current;
    el?.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Mobile & tablet: swipeable carousel */}
      <div className="relative -mx-5 sm:mx-auto sm:max-w-xl lg:hidden">
        <div
          ref={scroller}
          onScroll={onScroll}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
          aria-label="Product images"
          role="region"
          tabIndex={0}
        >
          {images.map((img, i) => (
            <div key={i} className="w-full shrink-0 snap-center overflow-hidden bg-ivory-deep">
              <GalleryImg image={img} eager={i === 0} />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              aria-current={active === i}
              className={`h-1.5 rounded-full transition-all duration-500 ${active === i ? 'w-6 bg-ink' : 'w-1.5 bg-ink/30'}`}
            />
          ))}
        </div>
      </div>

      {/* Desktop: thumbnails + main image */}
      <div className="hidden gap-4 lg:grid lg:grid-cols-[96px_1fr]">
        <div className="flex flex-col gap-3">
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}: ${img.alt}`}
              aria-current={active === i}
              className={`overflow-hidden bg-ivory-deep ring-offset-2 ring-offset-ivory transition-all duration-300 ${
                active === i ? 'ring-1 ring-ink' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <GalleryImg image={img} />
            </button>
          ))}
        </div>
        <div className="group relative overflow-hidden bg-ivory-deep">
          {images.map((img, i) => (
            <div
              key={i}
              className={`transition-opacity duration-700 ${i === active ? 'relative opacity-100' : 'pointer-events-none absolute inset-0 opacity-0'}`}
              aria-hidden={i !== active}
            >
              <div className="h-full w-full transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-[1.04]">
                <GalleryImg image={img} eager={i === 0} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
