import { ArrowRight, Heart, Compass, Smartphone, Printer, Download } from 'lucide-react';
import { BOOKS, BUNDLE, FAQS, BookProduct } from '../data/catalog';
import { CoverShowcase, ResilientImage } from './CoverShowcase';
import { PhonePreviewMockup } from './PhonePreviewMockup';
import { BlogPreviewSection } from './BlogView';
import { FaqAccordion } from './FaqAccordion';
import { FreeEbookSection } from './FreeEbookSection';
import { useCurrency } from '../context/CurrencyContext';

interface HomePageProps {
  wishlistIds: string[];
  onToggleWishlist: (bookId: string) => void;
  onSelectBook: (bookId: string) => void;
  onAddBook: (book: BookProduct) => void;
  onAddBundle: () => void;
  onExploreBooks: () => void;
  onOpenQuiz: () => void;
  onOpenFlipbook: () => void;
  onSelectPost: (postId: string) => void;
  onOpenJournal: () => void;
}

export function HomePage({
  wishlistIds,
  onToggleWishlist,
  onSelectBook,
  onAddBook,
  onAddBundle,
  onExploreBooks,
  onOpenQuiz,
  onOpenFlipbook,
  onSelectPost,
  onOpenJournal,
}: HomePageProps) {
  const { formatPrice } = useCurrency();
  return (
    <div>
      {/* Hero section */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 sm:pt-20 pb-14 sm:pb-20 text-center">
        <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.24em] text-[#C23B63]">
          Less scrolling. More cooking.
        </p>

        <h1 className="font-serif text-[50px] sm:text-[70px] lg:text-[82px] leading-[1.02] tracking-[-0.02em] text-[#4B1E35] mt-4 sm:mt-5">
          Every recipe.
          <br />
          Pictured <span className="italic text-[#C23B63]">simply.</span>
        </h1>

        <p className="mt-5 sm:mt-6 text-[17px] sm:text-[19px] leading-[1.6] text-[#8A5A6E] max-w-xl mx-auto">
          Beautiful illustrated cookbooks, pictured step by step, made for your
          phone.
        </p>

        <div className="mt-8 sm:mt-9 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={onExploreBooks}
            className="inline-flex items-center gap-2.5 px-8 sm:px-9 py-4 rounded-full bg-[#C23B63] text-[#FFF7F3] text-[16px] font-medium shadow-raspberry hover:bg-[#A93055] hover:shadow-raspberry-hover hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C23B63] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF7F3]"
          >
            Explore the cookbooks
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-[14px] text-[#8A5A6E]">
            <span className="text-[#C23B63] tracking-[0.12em] mr-1.5" aria-label="5 out of 5 stars">
              ★★★★★
            </span>
            Loved by home cooks
          </p>
        </div>

        {/* Signature fanned 3-book hero collage */}
        <div className="mt-10 sm:mt-14 relative mx-auto max-w-[440px] sm:max-w-[560px]">
          <div
            className="absolute inset-x-4 bottom-2 top-8 rounded-[32px] bg-[#F7D9E3]/55 -z-10"
            aria-hidden="true"
          />
          <div className="flex items-end justify-center pt-4 pb-6 px-2">
            <button
              type="button"
              onClick={() => onSelectBook(BOOKS[1].id)}
              aria-label={`View ${BOOKS[1].title}`}
              className="w-[34%] sm:w-[32%] aspect-[3/4] rounded-[14px] overflow-hidden book-shadow -rotate-8 translate-x-4 translate-y-2 border-2 border-white bg-[#4B1E35] transition-transform duration-300 hover:-rotate-4 hover:-translate-y-1 z-10"
            >
              <ResilientImage
                src={BOOKS[1].coverImage}
                alt={BOOKS[1].coverAlt}
                className="w-full h-full object-cover"
              />
            </button>

            <button
              type="button"
              onClick={() => onSelectBook(BOOKS[0].id)}
              aria-label={`View ${BOOKS[0].title}`}
              className="w-[40%] sm:w-[38%] aspect-[3/4] rounded-[16px] overflow-hidden book-shadow -rotate-1 border-2 border-white bg-[#F7D9E3] transition-transform duration-300 hover:-translate-y-2 z-20"
            >
              <ResilientImage
                src={BOOKS[0].coverImage}
                alt={BOOKS[0].coverAlt}
                className="w-full h-full object-cover"
              />
            </button>

            <button
              type="button"
              onClick={() => onSelectBook(BOOKS[2].id)}
              aria-label={`View ${BOOKS[2].title}`}
              className="w-[34%] sm:w-[32%] aspect-[3/4] rounded-[14px] overflow-hidden book-shadow rotate-8 -translate-x-4 translate-y-3 border-2 border-white bg-[#FBE3D3] transition-transform duration-300 hover:rotate-4 hover:-translate-y-1 z-30"
            >
              <ResilientImage
                src={BOOKS[2].coverImage}
                alt={BOOKS[2].coverAlt}
                className="w-full h-full object-cover"
              />
            </button>
          </div>
        </div>
      </section>

      {/* Three cookbook cards row */}
      <section
        id="books"
        className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-16 sm:pb-24 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C23B63]">
              The Collection
            </p>
            <h2 className="font-serif text-[36px] sm:text-[46px] text-[#4B1E35] leading-[1.06] mt-1">
              Find your next favorite.
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenQuiz}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#F0D7DE] text-[13.5px] font-medium text-[#4B1E35] hover:border-[#C23B63] hover:text-[#C23B63] transition-colors shadow-sm whitespace-nowrap"
          >
            <Compass className="w-4 h-4 text-[#C23B63]" />
            Not sure? Take the quiz
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {BOOKS.map((book) => {
            const isSaved = wishlistIds.includes(book.id);
            return (
              <article
                key={book.id}
                className="group relative flex flex-col bg-white rounded-[20px] p-4 border border-[#F0D7DE] shadow-mimette transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-mimette-lg"
              >
                {/* Wishlist heart */}
                <button
                  type="button"
                  onClick={() => onToggleWishlist(book.id)}
                  aria-label={
                    isSaved
                      ? `Remove ${book.title} from saved books`
                      : `Save ${book.title} for later`
                  }
                  aria-pressed={isSaved}
                  className="absolute top-6 right-6 z-20 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm border border-[#F0D7DE] flex items-center justify-center shadow-sm hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C23B63]"
                >
                  <Heart
                    className={`w-4 h-4 transition-colors ${
                      isSaved
                        ? 'fill-[#C23B63] text-[#C23B63]'
                        : 'text-[#4B1E35] hover:text-[#C23B63]'
                    }`}
                    strokeWidth={1.8}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectBook(book.id)}
                  className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C23B63] rounded-[16px]"
                >
                  <CoverShowcase book={book} />
                </button>

                <div className="pt-5 px-1 pb-2 flex-1 flex flex-col justify-between">
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectBook(book.id)}
                      className="text-left w-full focus-visible:outline-none focus-visible:underline"
                    >
                      <h3 className="font-serif text-[25px] sm:text-[26px] text-[#4B1E35] leading-tight group-hover:text-[#C23B63] transition-colors">
                        {book.title}
                      </h3>
                    </button>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#8A5A6E]">
                      {book.shortTagline}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#F0D7DE] flex items-center justify-between gap-3">
                    <p className="text-[15px] text-[#8A5A6E] tabular-nums">
                      <span className="font-semibold text-[#C23B63] text-[17px]">
                        {formatPrice(book.price)}
                      </span>{' '}
                      · {book.recipeCount} recipes
                    </p>
                    <button
                      type="button"
                      onClick={() => onAddBook(book)}
                      className="text-[13px] font-medium text-[#4B1E35] hover:text-[#C23B63] transition-colors whitespace-nowrap py-1 border-b border-[#F0D7DE] hover:border-[#C23B63]"
                    >
                      Add +
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Inline compact bundle callout */}
        <div className="mt-12 rounded-[20px] bg-[#F7D9E3]/45 border border-[#F0D7DE] px-6 py-7 sm:px-9 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="hidden sm:flex items-center shrink-0">
              {BOOKS.map((book, i) => (
                <div
                  key={book.id}
                  className={`w-12 aspect-[3/4] rounded-[8px] overflow-hidden border-2 border-white shadow-sm ${
                    i === 0 ? '-rotate-6' : i === 2 ? 'rotate-6 -ml-4' : '-ml-4 z-10'
                  }`}
                >
                  <ResilientImage
                    src={book.coverImage}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="text-center sm:text-left">
              <p className="font-serif text-[26px] sm:text-[28px] text-[#4B1E35] leading-tight">
                {BUNDLE.title}
              </p>
              <p className="text-[14px] text-[#8A5A6E] mt-1 tabular-nums">
                3 cookbooks ·{' '}
                <span className="font-semibold text-[#C23B63]">{formatPrice(BUNDLE.price)}</span>{' '}
                <span className="line-through">{formatPrice(BUNDLE.originalPrice)}</span>
              </p>
            </div>
          </div>

          <a
            href="#bundle"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#4B1E35] hover:text-[#C23B63] border-b border-[#4B1E35]/40 hover:border-[#C23B63] pb-1 transition-colors whitespace-nowrap"
          >
            Explore the bundle
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Phone mockup section */}
      <PhonePreviewMockup onOpenFlipbook={onOpenFlipbook} />

      {/* Full "Good together" Bundle section */}
      <section
        id="bundle"
        className="max-w-5xl mx-auto px-5 sm:px-8 pt-20 sm:pt-28 pb-10 scroll-mt-20"
      >
        <h2 className="font-serif text-[38px] sm:text-[48px] text-[#4B1E35] leading-[1.06] mb-8 text-center sm:text-left">
          Good together.
        </h2>

        <div className="bg-white rounded-[20px] border-2 border-[#C23B63] shadow-mimette-lg p-7 sm:p-11 lg:p-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            {/* Collage preview of all 3 cookbooks */}
            <div className="md:col-span-5 flex items-center justify-center">
              <div className="relative w-full max-w-[300px] aspect-[4/3] flex items-center justify-center">
                <div className="w-[44%] aspect-[3/4] rounded-[14px] overflow-hidden book-shadow -rotate-8 -translate-x-14 translate-y-2 border-2 border-white">
                  <ResilientImage
                    src={BOOKS[0].coverImage}
                    alt={BOOKS[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-[44%] aspect-[3/4] rounded-[14px] overflow-hidden book-shadow rotate-8 translate-x-14 translate-y-2 border-2 border-white">
                  <ResilientImage
                    src={BOOKS[2].coverImage}
                    alt={BOOKS[2].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute w-[48%] aspect-[3/4] rounded-[14px] overflow-hidden book-shadow z-10 -translate-y-2 border-2 border-white">
                  <ResilientImage
                    src={BOOKS[1].coverImage}
                    alt={BOOKS[1].title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Bundle details */}
            <div className="md:col-span-7 text-center md:text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C23B63]">
                Best Value
              </p>
              <h3 className="font-serif text-[36px] sm:text-[44px] leading-[1.08] text-[#4B1E35] mt-2">
                {BUNDLE.title}
              </h3>
              <p className="text-[16px] font-medium text-[#8A5A6E] mt-2 tabular-nums">
                {BUNDLE.subtitle}
              </p>
              <p className="text-[15px] leading-relaxed text-[#4B1E35]/80 mt-4 max-w-md mx-auto md:mx-0">
                {BUNDLE.description}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-center gap-5 sm:gap-7">
                <div className="flex items-baseline gap-2.5 tabular-nums">
                  <span className="text-[22px] text-[#8A5A6E] line-through">
                    {formatPrice(BUNDLE.originalPrice)}
                  </span>
                  <span className="text-[44px] font-semibold text-[#C23B63] leading-none">
                    {formatPrice(BUNDLE.price)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onAddBundle}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#4B1E35] text-[#FFF7F3] text-[15px] font-medium shadow-mimette hover:bg-[#6A304E] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
                >
                  Add the bundle
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Value comparison strip */}
          <div className="mt-10 pt-7 border-t border-[#F0D7DE] grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="py-3 px-4 rounded-[14px] bg-[#FFF7F3]">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#8A5A6E]">
                Single book
              </p>
              <p className="font-serif text-[22px] text-[#4B1E35] mt-1 tabular-nums">
                {formatPrice(12)} – {formatPrice(14)}
              </p>
              <p className="text-[12.5px] text-[#8A5A6E] tabular-nums">
                15 recipes · ~{formatPrice(0.8, true)} / recipe
              </p>
            </div>
            <div className="py-3 px-4 rounded-[14px] bg-[#FFF7F3]">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#8A5A6E]">
                Two books
              </p>
              <p className="font-serif text-[22px] text-[#4B1E35] mt-1 tabular-nums">
                {formatPrice(24)} – {formatPrice(26)}
              </p>
              <p className="text-[12.5px] text-[#8A5A6E] tabular-nums">
                30 recipes · ~{formatPrice(0.83, true)} / recipe
              </p>
            </div>
            <div className="py-3 px-4 rounded-[14px] bg-[#F7D9E3]/60 border border-[#C23B63]/35">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C23B63]">
                All 3 · Save {formatPrice(9)}
              </p>
              <p className="font-serif text-[22px] text-[#4B1E35] mt-1 tabular-nums">
                {formatPrice(29)} total
              </p>
              <p className="text-[12.5px] font-medium text-[#C23B63] tabular-nums">
                45 recipes · {formatPrice(0.64, true)} / recipe
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Free starter ebook email capture matching screenshot 103917 */}
      <FreeEbookSection />

      {/* Blog / Journal preview section */}
      <BlogPreviewSection
        onSelectPost={onSelectPost}
        onOpenJournal={onOpenJournal}
      />

      {/* Every edition includes (replaces reader reviews) */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20 sm:pb-24">
        <div className="border-t border-[#F0D7DE] pt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C23B63]">
                Designed for real kitchens
              </p>
              <h2 className="font-serif text-[34px] sm:text-[42px] text-[#4B1E35] leading-[1.08] mt-1">
                Every edition includes.
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenFlipbook}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 text-[14px] font-medium text-[#4B1E35] border-b border-[#C23B63] pb-1 hover:text-[#C23B63] transition-colors whitespace-nowrap"
            >
              Preview a sample spread
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="rounded-[20px] bg-white border border-[#F0D7DE] p-6 sm:p-7 shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-full bg-[#F7D9E3]/70 text-[#C23B63] flex items-center justify-center">
                <Smartphone className="w-5 h-5" strokeWidth={1.7} />
              </div>
              <h3 className="font-serif text-[23px] text-[#4B1E35] leading-snug">
                Made for your phone
              </h3>
              <p className="text-[14.5px] leading-relaxed text-[#8A5A6E]">
                Clean portrait pages sized for effortless glance reading while your hands are busy—no pinching, zooming, or pop-ups.
              </p>
            </div>

            <div className="rounded-[20px] bg-white border border-[#F0D7DE] p-6 sm:p-7 shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-full bg-[#FBE3D3] text-[#C23B63] flex items-center justify-center">
                <Printer className="w-5 h-5" strokeWidth={1.7} />
              </div>
              <h3 className="font-serif text-[23px] text-[#4B1E35] leading-snug">
                Print-friendly copy
              </h3>
              <p className="text-[14.5px] leading-relaxed text-[#8A5A6E]">
                Prefer paper on the counter? Every purchase includes a crisp, ink-saving edition ready for a binder or fridge clip.
              </p>
            </div>

            <div className="rounded-[20px] bg-white border border-[#F0D7DE] p-6 sm:p-7 shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-full bg-[#F5EBF0] text-[#4B1E35] flex items-center justify-center">
                <Download className="w-5 h-5" strokeWidth={1.7} />
              </div>
              <h3 className="font-serif text-[23px] text-[#4B1E35] leading-snug">
                Yours forever, offline
              </h3>
              <p className="text-[14.5px] leading-relaxed text-[#8A5A6E]">
                One simple purchase with instant PDF delivery and no recurring subscription. Keep your cookbooks on every device.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Good to know FAQ */}
      <FaqAccordion items={FAQS} />
    </div>
  );
}
