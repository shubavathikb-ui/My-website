import {useState} from 'react';
import {UtensilsCrossed} from 'lucide-react';

interface FoodImageProps {
  src?: string;
  alt: string;
  title: string;
  className?: string;
}

/**
 * Resilient food image component enforcing referrerPolicy="no-referrer"
 * and a styled dark-espresso fallback surface if an image fails to load.
 */
export function FoodImage({src, alt, title, className = ''}: FoodImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#231C16] via-[#17120E] to-[#0E0B09] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center border border-[#D4A853]/30 bg-[#0B0A09]/60 text-[#D4A853]">
          <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="font-display text-lg font-semibold tracking-wide text-[#F5EFE6]">
          {title}
        </span>
        <span className="mt-1 text-xs text-[#B8AFA2]">Malhotri Suupra Kitchen</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
