import { ArrowUpRight, Lock } from 'lucide-react';
import { BOOKS, PREVIEW_IMAGES } from '../data/catalog';
import { ResilientImage } from './CoverShowcase';

interface PhonePreviewMockupProps {
  onOpenFlipbook: () => void;
}

export function PhonePreviewMockup({ onOpenFlipbook }: PhonePreviewMockupProps) {
  const featured = BOOKS[0];

  return (
    <section
      id="look-inside"
      className="bg-[#F6EBE6]/70 border-y border-[#F0D7DE] py-16 sm:py-24 scroll-mt-16"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <h2 className="font-serif text-[40px] sm:text-[54px] leading-[1.06] text-[#4B1E35]">
          Your cookbook.
          <br />
          On your phone.
        </h2>

        <button
          type="button"
          onClick={onOpenFlipbook}
          className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 rounded-[14px] border border-[#4B1E35]/25 bg-white/80 text-[#4B1E35] text-[15px] font-medium hover:bg-white hover:border-[#C23B63] hover:text-[#C23B63] transition-all shadow-sm"
        >
          Flip through sample pages
          <ArrowUpRight className="w-4 h-4" />
        </button>

        {/* Realistic dark-frame phone viewport displaying Mimette PDF spread */}
        <div
          onClick={onOpenFlipbook}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenFlipbook();
            }
          }}
          aria-label="Open interactive sample spread reader"
          className="mt-12 sm:mt-14 mx-auto w-full max-w-[360px] sm:max-w-[390px] rounded-[42px] bg-[#2C1823] p-3 sm:p-3.5 shadow-mimette-lg cursor-pointer transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C23B63]/40"
        >
          {/* Speaker notch */}
          <div className="w-20 h-1.5 rounded-full bg-[#4B3240] mx-auto mb-3 mt-1" aria-hidden="true" />

          <div className="rounded-[30px] bg-[#FFFBF8] overflow-hidden text-left px-5 pt-5 pb-4">
            {/* PDF page header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#F0D7DE]">
              <span className="font-serif italic text-[14px] text-[#4B1E35]">
                mimette<span className="text-[#C23B63]">.</span>
              </span>
              <span className="text-[10px] tracking-[0.16em] uppercase text-[#8A5A6E]">
                {featured.title}
              </span>
            </div>

            {/* Recipe heading */}
            <div className="pt-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C23B63]">
                01 / Red sauce, good mood
              </p>
              <h3 className="font-serif text-[26px] leading-[1.1] text-[#4B1E35] mt-1">
                {featured.spotlightRecipe.title}
              </h3>
              <p className="text-[12.5px] text-[#8A5A6E] mt-1">
                {featured.shortTagline}
              </p>

              {/* Info bar */}
              <div className="mt-3 rounded-[10px] bg-[#F7D9E3]/55 px-3 py-1.5 flex items-center justify-between text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#4B1E35]">
                <span>Serves 4</span>
                <span>25 min total</span>
                <span>6 steps</span>
              </div>
            </div>

            {/* Dual visual illustrations */}
            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <div className="aspect-square rounded-[12px] overflow-hidden bg-[#FDF0F4] border border-[#F0D7DE]">
                <ResilientImage
                  src={featured.coverImage}
                  alt="Illustrated bowl of blushed tomato rigatoni"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-[12px] overflow-hidden bg-[#FDF0F4] border border-[#F0D7DE]">
                <ResilientImage
                  src={PREVIEW_IMAGES.ingredients}
                  alt="Illustrated pasta night ingredients flat-lay"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Locked recipe structure teaser */}
            <div className="mt-4 relative rounded-[14px] border border-[#F0D7DE] bg-[#FFF7F3] p-4 overflow-hidden">
              <div className="space-y-2.5 select-none blur-[2.5px] opacity-65" aria-hidden="true">
                <p className="font-serif text-[16px] text-[#4B1E35]">What you need</p>
                <div className="flex justify-between gap-4">
                  <div className="h-2.5 w-2/3 rounded bg-[#4B1E35]/20" />
                  <div className="h-2.5 w-1/4 rounded bg-[#C23B63]/25" />
                </div>
                <div className="flex justify-between gap-4">
                  <div className="h-2.5 w-1/2 rounded bg-[#4B1E35]/20" />
                  <div className="h-2.5 w-1/3 rounded bg-[#C23B63]/25" />
                </div>
                <div className="flex justify-between gap-4">
                  <div className="h-2.5 w-3/5 rounded bg-[#4B1E35]/20" />
                  <div className="h-2.5 w-1/5 rounded bg-[#C23B63]/25" />
                </div>
              </div>

              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FFF7F3]/60 text-center p-4">
                <span className="w-8 h-8 rounded-full bg-[#4B1E35] text-[#FFF7F3] flex items-center justify-center mb-1.5">
                  <Lock className="w-3.5 h-3.5" />
                </span>
                <p className="text-[12px] font-semibold text-[#4B1E35]">
                  Tap to flip through sample spreads
                </p>
              </div>
            </div>

            {/* PDF page footer */}
            <div className="mt-4 pt-2.5 border-t border-[#F0D7DE] flex items-center justify-between text-[9px] uppercase tracking-[0.14em] text-[#8A5A6E]">
              <span>Mimette</span>
              <span>Contents</span>
              <span className="tabular-nums">9</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
