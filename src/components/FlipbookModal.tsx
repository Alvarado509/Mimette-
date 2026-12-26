import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { BOOKS, BUNDLE, BookProduct, PREVIEW_IMAGES } from '../data/catalog';
import { ResilientImage } from './CoverShowcase';
import { useCurrency } from '../context/CurrencyContext';

interface FlipbookModalProps {
  isOpen: boolean;
  book?: BookProduct | null;
  onClose: () => void;
  onAddBook: (book: BookProduct) => void;
  onAddBundle: () => void;
}

export function FlipbookModal({
  isOpen,
  book,
  onClose,
  onAddBook,
  onAddBundle,
}: FlipbookModalProps) {
  const activeBook = book ?? BOOKS[0];
  const [pageIdx, setPageIdx] = useState(0);
  const { formatPrice } = useCurrency();

  useEffect(() => {
    if (isOpen) setPageIdx(0);
  }, [isOpen, activeBook.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setPageIdx((p) => Math.min(p + 1, 4));
      if (e.key === 'ArrowLeft') setPageIdx((p) => Math.max(p - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const pages = [
    {
      label: 'Cover',
      title: activeBook.title,
      subtitle: `${activeBook.coverKicker} · ${activeBook.pageCount} illustrated pages`,
      caption: 'Full-color phone PDF + ink-saving print copy included.',
      image: activeBook.coverImage,
    },
    {
      label: 'Ingredients',
      title: 'Visual pantry spread',
      subtitle: 'Chapter opener · Know everything at a glance',
      caption: 'Every ingredient illustrated neatly so prep feels calm before you turn on the stove.',
      image: PREVIEW_IMAGES.ingredients,
    },
    {
      label: 'Steps 1–3',
      title: 'Prep & simmer cues',
      subtitle: 'Illustrated workflow · First half',
      caption: 'See slice size, saucepan color, and gentle heat cues right on your phone screen.',
      image: PREVIEW_IMAGES.stepsEarly,
    },
    {
      label: 'Steps 4–6',
      title: 'Toss & plate finish',
      subtitle: 'Illustrated workflow · Final half',
      caption: 'Follow finishing touches, garnish balance, and serving moments with zero wall of text.',
      image: PREVIEW_IMAGES.stepsFinish,
    },
    {
      label: 'Unlock PDF',
      title: `Ready to cook ${activeBook.title}?`,
      subtitle: `${activeBook.recipeCount} complete illustrated recipes`,
      caption: `Get this edition for ${formatPrice(activeBook.price)} or save with all 3 books in The Mimette Bundle.`,
      image: activeBook.coverImage,
    },
  ];

  const current = pages[pageIdx];
  const isLast = pageIdx === pages.length - 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4B1E35]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Flip through ${activeBook.title} sample spreads`}
    >
      <button
        type="button"
        onClick={onClose}
        className="fixed inset-0"
        aria-label="Close reader"
      />

      <div className="relative z-10 w-full max-w-2xl bg-[#FFF7F3] rounded-[24px] border border-[#F0D7DE] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Top bar */}
        <div className="px-5 sm:px-6 py-4 bg-white border-b border-[#F0D7DE] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#C23B63]">
              Sample Reader · Page {pageIdx + 1} of {pages.length}
            </p>
            <h2 className="font-serif text-[20px] sm:text-[22px] text-[#4B1E35] truncate">
              {activeBook.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#4B1E35] hover:bg-[#F7D9E3]/70 transition-colors shrink-0"
            aria-label="Close sample reader"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Spread view */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          <div className="sm:col-span-6">
            <div className="aspect-[3/4] rounded-[16px] overflow-hidden book-shadow bg-white border border-[#F0D7DE]">
              <ResilientImage
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="sm:col-span-6 space-y-4 text-center sm:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A5A6E]">
              {current.label} · {current.subtitle}
            </p>
            <h3 className="font-serif text-[28px] sm:text-[32px] leading-[1.1] text-[#4B1E35]">
              {current.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-[#4B1E35]/85">
              {current.caption}
            </p>

            {isLast && (
              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onAddBook(activeBook);
                    onClose();
                  }}
                  className="w-full py-3.5 px-6 rounded-full bg-[#C23B63] text-[#FFF7F3] text-[15px] font-medium shadow-raspberry hover:bg-[#A93055] transition-all flex items-center justify-center gap-2"
                >
                  Add {activeBook.title} · {formatPrice(activeBook.price)}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onAddBundle();
                  }}
                  className="w-full py-3 px-6 rounded-full bg-[#4B1E35] text-[#FFF7F3] text-[14px] font-medium hover:bg-[#6A304E] transition-colors"
                >
                  Or get all 3 · {formatPrice(BUNDLE.price)} →
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Bottom page controls */}
        <div className="px-5 sm:px-6 py-4 bg-white border-t border-[#F0D7DE] flex items-center justify-between gap-4">
          <button
            type="button"
            disabled={pageIdx === 0}
            onClick={() => setPageIdx((p) => Math.max(p - 1, 0))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#F0D7DE] text-[13.5px] font-medium text-[#4B1E35] hover:border-[#C23B63] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Prev
          </button>

          <div className="flex items-center gap-1.5" aria-label="Sample pages">
            {pages.map((p, idx) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setPageIdx(idx)}
                aria-label={`Go to page ${idx + 1}: ${p.label}`}
                className={`h-2 rounded-full transition-all ${
                  idx === pageIdx ? 'w-6 bg-[#C23B63]' : 'w-2 bg-[#F0D7DE] hover:bg-[#E88CA8]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            disabled={isLast}
            onClick={() => setPageIdx((p) => Math.min(p + 1, pages.length - 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#4B1E35] text-[#FFF7F3] text-[13.5px] font-medium hover:bg-[#6A304E] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
