import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { BookProduct } from '../data/catalog';

interface BookImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Mimette',
}: BookImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F7D9E3] text-[#4B1E35] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-8 h-8 text-[#C23B63] mb-2" strokeWidth={1.5} />
        <span className="font-serif text-lg">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

interface CoverShowcaseProps {
  book: BookProduct;
  compact?: boolean;
  hideFooterRight?: boolean;
}

export function CoverShowcase({
  book,
  compact = false,
  hideFooterRight = false,
}: CoverShowcaseProps) {
  const isDarkTheme = book.theme === 'plum';

  return (
    <div
      className={`relative w-full aspect-[3/4] ${book.gradientClass} rounded-[18px] overflow-hidden flex flex-col justify-between ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      {/* Top quiet volume kicker */}
      <div className="flex items-center justify-between z-10">
        <span
          className={`text-[10px] font-medium uppercase tracking-[0.22em] ${
            isDarkTheme ? 'text-[#F7D9E3]' : 'text-[#4B1E35]/75'
          }`}
        >
          Mimette<span className={isDarkTheme ? 'text-[#E88CA8]' : 'text-[#C23B63]'}>.</span> {book.coverKicker}
        </span>
        <span
          className={`text-[10px] font-medium uppercase tracking-[0.18em] ${
            isDarkTheme ? 'text-[#FFF7F3]/80' : 'text-[#8A5A6E]'
          }`}
        >
          PDF
        </span>
      </div>

      {/* Centered framed dish illustration */}
      <div className="relative mx-auto my-auto w-[84%] aspect-[3/4] rounded-[14px] overflow-hidden book-shadow bg-[#FFF7F3] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
        <ResilientImage
          src={book.coverImage}
          alt={book.coverAlt}
          fallbackLabel={book.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Subtle footer caption on cover art */}
      <div className="flex items-center justify-between z-10">
        <span
          className={`font-serif italic text-[13px] ${
            isDarkTheme ? 'text-[#FFF7F3]' : 'text-[#4B1E35]'
          }`}
        >
          {book.recipeCount} pictured recipes
        </span>
        {!hideFooterRight && (
          <span
            className={`text-[10px] tracking-[0.14em] uppercase ${
              isDarkTheme ? 'text-[#F7D9E3]/90' : 'text-[#4B1E35]/70'
            }`}
          >
            Step by step
          </span>
        )}
      </div>
    </div>
  );
}
