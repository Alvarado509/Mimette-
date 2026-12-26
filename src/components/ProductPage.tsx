import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, Plus, Minus, ZoomIn, X, Heart } from 'lucide-react';
import {
  BOOKS,
  BUNDLE,
  BookProduct,
  FAQS,
  PREVIEW_IMAGES,
  PREVIEW_TABS,
  PreviewTabId,
} from '../data/catalog';
import { CoverShowcase, ResilientImage } from './CoverShowcase';
import { FaqAccordion } from './FaqAccordion';
import { useCurrency } from '../context/CurrencyContext';

interface ProductPageProps {
  book: BookProduct;
  isSaved: boolean;
  onToggleWishlist: (bookId: string) => void;
  onBack: () => void;
  onSelectBook: (bookId: string) => void;
  onAddBook: (book: BookProduct) => void;
  onAddBundle: () => void;
  onOpenFlipbook: (book: BookProduct) => void;
}

export function ProductPage({
  book,
  isSaved,
  onToggleWishlist,
  onBack,
  onSelectBook,
  onAddBook,
  onAddBundle,
  onOpenFlipbook,
}: ProductPageProps) {
  const { formatPrice } = useCurrency();
  const [activeTab, setActiveTab] = useState<PreviewTabId>('cookbook');
  const [justAdded, setJustAdded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxZoomed, setLightboxZoomed] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openDetail, setOpenDetail] = useState<'ingredients' | 'about' | null>(null);

  useEffect(() => {
    setActiveTab('cookbook');
    setJustAdded(false);
    setSelectedCategory('All');
    setOpenDetail(null);
    setLightboxOpen(false);
    setLightboxZoomed(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [book.id]);

  useEffect(() => {
    if (!lightboxOpen) setLightboxZoomed(false);
  }, [lightboxOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxOpen) setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  const handleAdd = () => {
    onAddBook(book);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredRecipes =
    selectedCategory === 'All'
      ? book.recipes
      : book.recipes.filter((r) => r.category === selectedCategory);

  const otherBooks = BOOKS.filter((b) => b.id !== book.id);
  const isDarkTheme = book.theme === 'plum';

  const renderMainPreview = () => {
    switch (activeTab) {
      case 'cookbook':
        return <CoverShowcase book={book} hideFooterRight />;

      case 'ingredients':
        return (
          <div className="relative w-full aspect-[3/4] rounded-[18px] overflow-hidden bg-[#FFFBF7] border border-[#F0D7DE] flex flex-col">
            <div className="flex-1 overflow-hidden relative">
              <ResilientImage
                src={PREVIEW_IMAGES.ingredients}
                alt={`Illustrated ingredient spread preview for ${book.title}`}
                fallbackLabel="Ingredients Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4B1E35]/85 via-[#4B1E35]/40 to-transparent px-6 pt-16 pb-16 text-[#FFF7F3]">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7D9E3]">
                  Visual Pantry Spread
                </p>
                <p className="font-serif text-[20px] mt-1 leading-snug">
                  Every ingredient illustrated before you turn on the stove.
                </p>
              </div>
            </div>
          </div>
        );

      case 'steps-early':
        return (
          <div className="relative w-full aspect-[3/4] rounded-[18px] overflow-hidden bg-[#FFFBF7] border border-[#F0D7DE] flex flex-col">
            <div className="flex-1 overflow-hidden relative">
              <ResilientImage
                src={PREVIEW_IMAGES.stepsEarly}
                alt="Illustrated cooking steps 1 to 3 preview"
                fallbackLabel="Steps 1-3 Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4B1E35]/85 via-[#4B1E35]/40 to-transparent px-6 pt-16 pb-16 text-[#FFF7F3]">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7D9E3]">
                  Steps 1 – 3
                </p>
                <p className="font-serif text-[20px] mt-1 leading-snug">
                  Prep, simmer, and visual heat cues—glance at a glance.
                </p>
              </div>
            </div>
          </div>
        );

      case 'steps-finish':
        return (
          <div className="relative w-full aspect-[3/4] rounded-[18px] overflow-hidden bg-[#FFFBF7] border border-[#F0D7DE] flex flex-col">
            <div className="flex-1 overflow-hidden relative">
              <ResilientImage
                src={PREVIEW_IMAGES.stepsFinish}
                alt="Illustrated cooking steps 4 to 6 preview"
                fallbackLabel="Steps 4-6 Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4B1E35]/85 via-[#4B1E35]/40 to-transparent px-6 pt-16 pb-16 text-[#FFF7F3]">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7D9E3]">
                  Steps 4 – 6
                </p>
                <p className="font-serif text-[20px] mt-1 leading-snug">
                  Toss, garnish, and serve straight from skillet to table.
                </p>
              </div>
            </div>
          </div>
        );

      case 'pdf-cover':
        return (
          <div
            className={`relative w-full aspect-[3/4] rounded-[18px] overflow-hidden p-8 sm:p-10 flex flex-col items-center justify-between text-center ${book.gradientClass}`}
          >
            <div className="space-y-1.5">
              <p
                className={`text-[11px] font-medium uppercase tracking-[0.24em] ${
                  isDarkTheme ? 'text-[#F7D9E3]' : 'text-[#4B1E35]/80'
                }`}
              >
                Mimette<span className={isDarkTheme ? 'text-[#E88CA8]' : 'text-[#C23B63]'}>.</span> Illustrated Edition
              </p>
              <p
                className={`text-[11px] uppercase tracking-[0.18em] ${
                  isDarkTheme ? 'text-[#FFF7F3]/75' : 'text-[#8A5A6E]'
                }`}
              >
                {book.coverKicker} · {book.pageCount} Pages
              </p>
            </div>

            <div className="my-4 space-y-5 flex flex-col items-center">
              <div className="w-40 sm:w-48 aspect-[3/4] rounded-[14px] overflow-hidden book-shadow bg-[#FFF7F3] border border-[#FFF7F3]/60">
                <ResilientImage
                  src={book.coverImage}
                  alt={book.coverAlt}
                  fallbackLabel={book.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3
                className={`font-serif text-[34px] sm:text-[38px] leading-[1.05] ${
                  isDarkTheme ? 'text-[#FFF7F3]' : 'text-[#4B1E35]'
                }`}
              >
                {book.title}
              </h3>
            </div>

            <p
              className={`text-[13px] pb-10 sm:pb-8 ${
                isDarkTheme ? 'text-[#F7D9E3]/90' : 'text-[#4B1E35]/80'
              }`}
            >
              Full-color Phone PDF + Print Edition
            </p>
          </div>
        );

      case 'recipe':
        return (
          <div className="relative w-full aspect-[3/4] rounded-[18px] overflow-hidden bg-white border border-[#F0D7DE] p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between pb-4 border-b border-[#F0D7DE]">
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C23B63]">
                  Page Layout Preview
                </span>
                <span className="text-[12px] text-[#8A5A6E] tabular-nums">
                  {book.spotlightRecipe.time} · {book.spotlightRecipe.servings}
                </span>
              </div>

              <div className="pt-5 flex items-center gap-4">
                <div className="w-20 aspect-[3/4] rounded-[10px] overflow-hidden shrink-0 bg-[#F7D9E3]">
                  <ResilientImage
                    src={book.coverImage}
                    alt={book.spotlightRecipe.title}
                    fallbackLabel={book.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#8A5A6E]">
                    Featured Dish · 01
                  </p>
                  <h3 className="font-serif text-[22px] sm:text-[24px] text-[#4B1E35] leading-tight mt-0.5">
                    {book.spotlightRecipe.title}
                  </h3>
                  <p className="text-[13px] text-[#8A5A6E] mt-1.5 leading-snug">
                    {book.spotlightRecipe.note}
                  </p>
                </div>
              </div>

              <div className="relative mt-6 flex-1 rounded-[14px] bg-[#FFF7F3] border border-[#F0D7DE] p-5 overflow-hidden">
                <div className="space-y-4 select-none blur-[3px] opacity-60" aria-hidden="true">
                  <div>
                    <div className="h-3 w-24 rounded bg-[#E88CA8]/50 mb-2.5" />
                    <div className="space-y-2">
                      <div className="h-2.5 w-full rounded bg-[#4B1E35]/15" />
                      <div className="h-2.5 w-5/6 rounded bg-[#4B1E35]/15" />
                      <div className="h-2.5 w-4/6 rounded bg-[#4B1E35]/15" />
                    </div>
                  </div>
                  <div>
                    <div className="h-3 w-28 rounded bg-[#E88CA8]/50 mb-2.5" />
                    <div className="space-y-2">
                      <div className="h-2.5 w-full rounded bg-[#4B1E35]/15" />
                      <div className="h-2.5 w-11/12 rounded bg-[#4B1E35]/15" />
                      <div className="h-2.5 w-4/5 rounded bg-[#4B1E35]/15" />
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center bg-[#FFF7F3]/55">
                  <div className="w-10 h-10 rounded-full bg-[#4B1E35] text-[#FFF7F3] flex items-center justify-center mb-3 shadow-mimette">
                    <Lock className="w-4 h-4" />
                  </div>
                  <p className="font-serif text-[20px] text-[#4B1E35]">
                    Full recipe inside the PDF
                  </p>
                  <p className="text-[13px] text-[#8A5A6E] mt-1 max-w-[230px]">
                    Unlock all {book.recipeCount} illustrated recipes with exact measurements and visual steps.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="pb-16 md:pb-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 sm:pt-10">
        {/* Breadcrumb matching screenshot 103953 */}
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#8A5A6E] hover:text-[#4B1E35] transition-colors mb-5 sm:mb-7"
        >
          <ArrowLeft className="w-4 h-4" />
          All the cookbooks
        </button>

        {/* Top mobile-friendly header matching screenshot 103953 */}
        <div className="lg:hidden mb-6">
          <div className="flex items-start justify-between gap-4">
            <h1 className="font-serif text-[42px] leading-[1.05] text-[#4B1E35]">
              {book.title}
            </h1>
            <button
              type="button"
              onClick={() => onToggleWishlist(book.id)}
              aria-pressed={isSaved}
              aria-label={isSaved ? `Remove ${book.title} from saved books` : `Save ${book.title} for later`}
              className={`mt-1 w-11 h-11 rounded-full border transition-colors flex items-center justify-center shrink-0 ${
                isSaved
                  ? 'border-[#C23B63] bg-[#FDF0F4] text-[#C23B63]'
                  : 'border-[#F0D7DE] bg-white text-[#4B1E35] hover:border-[#C23B63] hover:text-[#C23B63]'
              }`}
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-[#C23B63]' : ''}`} strokeWidth={1.75} />
            </button>
          </div>
          <p className="mt-2 text-[16px] text-[#8A5A6E]">{book.shortTagline}</p>
          <div className="mt-4 pt-3 border-t border-[#F0D7DE] flex items-center gap-5">
            <span className="text-[32px] font-medium text-[#C23B63] tabular-nums leading-none">
              {formatPrice(book.price)}
            </span>
            <div className="pl-5 border-l border-[#F0D7DE] text-[13.5px] text-[#8A5A6E] leading-snug">
              <p className="tabular-nums">{book.recipeCount} recipes · {book.pageCount} illustrated pages</p>
              <p>Digital PDF</p>
            </div>
          </div>
        </div>

        {/* Main PDP split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Gallery + 6 thumbnail previews */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-[20px] shadow-mimette overflow-hidden group">
              <div
                onClick={() => setLightboxOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxOpen(true);
                  }
                }}
                aria-label="Tap to enlarge preview illustration"
                className="cursor-zoom-in"
              >
                {renderMainPreview()}
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxOpen(true);
                }}
                className="absolute bottom-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-sm text-[12px] font-medium text-[#4B1E35] shadow-md hover:bg-white transition-colors cursor-zoom-in"
                aria-label="Enlarge preview image"
              >
                <ZoomIn className="w-3.5 h-3.5 text-[#C23B63]" />
                Tap to enlarge
              </button>
            </div>

            {/* Thumbnail strip matching screenshot 103958 */}
            <div
              className="grid grid-cols-3 sm:grid-cols-6 gap-2.5"
              role="tablist"
              aria-label="Cookbook preview views"
            >
              {PREVIEW_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                const thumbContent = () => {
                  if (tab.id === 'ingredients') {
                    return (
                      <ResilientImage
                        src={PREVIEW_IMAGES.ingredients}
                        alt={tab.label}
                        className="w-full h-full object-cover"
                      />
                    );
                  }
                  if (tab.id === 'steps-early') {
                    return (
                      <ResilientImage
                        src={PREVIEW_IMAGES.stepsEarly}
                        alt={tab.label}
                        className="w-full h-full object-cover"
                      />
                    );
                  }
                  if (tab.id === 'steps-finish') {
                    return (
                      <ResilientImage
                        src={PREVIEW_IMAGES.stepsFinish}
                        alt={tab.label}
                        className="w-full h-full object-cover"
                      />
                    );
                  }
                  if (tab.id === 'pdf-cover') {
                    return (
                      <div className={`w-full h-full ${book.gradientClass} flex items-center justify-center p-2`}>
                        <span
                          className={`font-serif text-[10px] text-center leading-tight ${
                            isDarkTheme ? 'text-[#FFF7F3]' : 'text-[#4B1E35]'
                          }`}
                        >
                          {book.title}
                        </span>
                      </div>
                    );
                  }
                  if (tab.id === 'recipe') {
                    return (
                      <div className="w-full h-full bg-white flex flex-col items-center justify-center gap-1 p-1.5">
                        <Lock className="w-4 h-4 text-[#C23B63]" />
                        <div className="w-full space-y-1">
                          <div className="h-1 w-full bg-[#F0D7DE] rounded" />
                          <div className="h-1 w-4/5 bg-[#F0D7DE] rounded" />
                        </div>
                      </div>
                    );
                  }
                  return (
                    <ResilientImage
                      src={book.coverImage}
                      alt={tab.label}
                      className="w-full h-full object-cover"
                    />
                  );
                };

                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className="group flex flex-col items-center gap-1.5 rounded-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C23B63]"
                  >
                    <div
                      className={`w-full aspect-[3/4] rounded-[12px] overflow-hidden border-2 transition-all bg-white ${
                        isActive
                          ? 'border-[#C23B63] shadow-sm scale-[1.02]'
                          : 'border-[#F0D7DE] opacity-85 group-hover:opacity-100 group-hover:border-[#E88CA8]'
                      }`}
                    >
                      {thumbContent()}
                    </div>
                    <span
                      className={`text-[11px] leading-tight text-center transition-colors ${
                        isActive
                          ? 'font-semibold text-[#C23B63]'
                          : 'font-medium text-[#8A5A6E] group-hover:text-[#4B1E35]'
                      }`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Contiguous purchase module matching screenshot 103958 */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-5">
            <div className="hidden lg:block">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C23B63]">
                {book.coverKicker} · Illustrated digital cookbook
              </p>
              <div className="mt-2 flex items-start justify-between gap-4">
                <h1 className="font-serif text-[46px] xl:text-[52px] leading-[1.05] text-[#4B1E35]">
                  {book.title}
                </h1>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(book.id)}
                  aria-pressed={isSaved}
                  aria-label={isSaved ? `Remove ${book.title} from saved books` : `Save ${book.title} for later`}
                  className={`mt-1 w-11 h-11 rounded-full border transition-colors flex items-center justify-center shrink-0 ${
                    isSaved
                      ? 'border-[#C23B63] bg-[#FDF0F4] text-[#C23B63]'
                      : 'border-[#F0D7DE] bg-white text-[#4B1E35] hover:border-[#C23B63] hover:text-[#C23B63]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-[#C23B63]' : ''}`} strokeWidth={1.75} />
                </button>
              </div>
              <p className="mt-2.5 text-[16px] text-[#8A5A6E]">{book.shortTagline}</p>
              <div className="mt-4 pt-4 border-t border-[#F0D7DE] flex items-center gap-5">
                <span className="text-[36px] font-medium text-[#C23B63] tabular-nums leading-none">
                  {formatPrice(book.price)}
                </span>
                <div className="pl-5 border-l border-[#F0D7DE] text-[14px] text-[#8A5A6E]">
                  <p className="tabular-nums">{book.recipeCount} recipes · {book.pageCount} illustrated pages</p>
                  <p>Digital PDF</p>
                </div>
              </div>
            </div>

            <p className="text-[15px] leading-[1.68] text-[#4B1E35]/85">
              {book.description}
            </p>

            {/* Primary & secondary full-width matching bars */}
            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={handleAdd}
                className="w-full h-[56px] px-8 rounded-full bg-[#C23B63] text-[#FFF7F3] text-[16px] font-medium shadow-raspberry hover:bg-[#A93055] hover:shadow-raspberry-hover transition-all flex items-center justify-center gap-2"
              >
                {justAdded ? (
                  <>
                    <Check className="w-5 h-5" />
                    Added to bag
                  </>
                ) : (
                  <>
                    Add to bag · {formatPrice(book.price)}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onOpenFlipbook(book)}
                className="w-full h-[56px] px-8 rounded-full border border-[#4B1E35]/20 bg-white text-[#4B1E35] text-[16px] font-medium hover:border-[#C23B63] hover:text-[#C23B63] transition-colors flex items-center justify-center gap-2"
              >
                Take a look inside
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-center text-[13px] text-[#8A5A6E] pt-0.5">
                Instant PDF download after checkout
              </p>
            </div>

            {/* 3-column specs row matching screenshot 103958 */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#F0D7DE] text-left">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A5A6E]">
                  Estimated Time
                </p>
                <p className="text-[13.5px] font-medium text-[#4B1E35] mt-1 tabular-nums">
                  {book.specs.time}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A5A6E]">
                  Servings
                </p>
                <p className="text-[13.5px] font-medium text-[#4B1E35] mt-1">
                  {book.specs.servings}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A5A6E]">
                  Equipment
                </p>
                <p className="text-[13.5px] font-medium text-[#4B1E35] mt-1">
                  {book.specs.equipment}
                </p>
              </div>
            </div>

            {/* Two expandable detail accordions matching screenshots 103958 & 104005 */}
            <div className="border-b border-[#F0D7DE]">
              <button
                type="button"
                onClick={() =>
                  setOpenDetail(openDetail === 'ingredients' ? null : 'ingredients')
                }
                aria-expanded={openDetail === 'ingredients'}
                className="w-full py-3.5 flex items-center justify-between text-left text-[15px] font-medium text-[#4B1E35] hover:text-[#C23B63] transition-colors"
              >
                <span>Ingredients &amp; equipment</span>
                {openDetail === 'ingredients' ? (
                  <Minus className="w-4 h-4 shrink-0" />
                ) : (
                  <Plus className="w-4 h-4 shrink-0" />
                )}
              </button>
              {openDetail === 'ingredients' && (
                <p className="pb-4 text-[14px] leading-relaxed text-[#8A5A6E]">
                  {book.ingredientsNote}
                </p>
              )}
            </div>

            <div className="border-b border-[#F0D7DE] -mt-5">
              <button
                type="button"
                onClick={() => setOpenDetail(openDetail === 'about' ? null : 'about')}
                aria-expanded={openDetail === 'about'}
                className="w-full py-3.5 flex items-center justify-between text-left text-[15px] font-medium text-[#4B1E35] hover:text-[#C23B63] transition-colors"
              >
                <span>About this cookbook</span>
                {openDetail === 'about' ? (
                  <Minus className="w-4 h-4 shrink-0" />
                ) : (
                  <Plus className="w-4 h-4 shrink-0" />
                )}
              </button>
              {openDetail === 'about' && (
                <div className="pb-4 space-y-2.5 text-[14px] leading-relaxed text-[#8A5A6E]">
                  <p>{book.aboutDetails}</p>
                  <ul className="space-y-1.5 pt-1">
                    {book.includes.map((line) => (
                      <li key={line} className="flex items-start gap-2 text-[#4B1E35]">
                        <Check className="w-4 h-4 text-[#C23B63] mt-0.5 shrink-0" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal jump nav bar matching screenshots 104005 / 104013 */}
      <div className="mt-12 border-y border-[#F0D7DE] bg-white/70">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center gap-6 sm:gap-10 overflow-x-auto no-scrollbar py-3.5 text-[13.5px] font-medium text-[#4B1E35]">
          <button
            type="button"
            onClick={() => scrollToId('all-recipes')}
            className="hover:text-[#C23B63] transition-colors whitespace-nowrap shrink-0"
          >
            All {book.recipeCount} recipes
          </button>
          <button
            type="button"
            onClick={() => scrollToId('illustrated-steps')}
            className="hover:text-[#C23B63] transition-colors whitespace-nowrap shrink-0"
          >
            The illustrated steps
          </button>
          <button
            type="button"
            onClick={() => scrollToId('faq')}
            className="hover:text-[#C23B63] transition-colors whitespace-nowrap shrink-0"
          >
            Good to know
          </button>
        </div>
      </div>

      {/* Featured Dish Cards matching screenshot 104005 */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20">
        <h2 className="font-serif text-[36px] sm:text-[44px] text-[#4B1E35] leading-tight mb-7">
          Something worth making.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {book.featuredDishes.map((dish) => (
            <div
              key={dish.title}
              className="rounded-[20px] bg-white border border-[#F0D7DE] p-4 flex items-center gap-4 shadow-sm"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden shrink-0 border-2 border-[#F7D9E3] bg-[#FFF7F3]">
                <ResilientImage
                  src={dish.image}
                  alt={dish.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#C23B63]">
                  {dish.yieldLabel}
                </p>
                <p className="font-serif text-[19px] text-[#4B1E35] leading-snug mt-1">
                  {dish.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filterable On the menu / All 15 recipes matching screenshot 104013 */}
      <section
        id="all-recipes"
        className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 scroll-mt-24"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C23B63]">
          On the menu
        </p>
        <h2 className="font-serif text-[38px] sm:text-[48px] text-[#4B1E35] mt-1 leading-tight">
          All {book.recipeCount} recipes.
        </h2>

        {/* Filter pills matching screenshot 104013 */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {([...book.categories, 'All'] as string[]).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#4B1E35] text-[#FFF7F3]'
                    : 'bg-white text-[#4B1E35] border border-[#F0D7DE] hover:border-[#C23B63]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {filteredRecipes.map((recipe) => (
            <div
              key={recipe.number}
              className="py-4 border-b border-[#F0D7DE] flex items-baseline justify-between gap-4"
            >
              <div className="flex items-baseline gap-3.5 min-w-0">
                <span className="text-[12px] font-semibold text-[#C23B63] tabular-nums shrink-0">
                  {recipe.number}
                </span>
                <span className="font-serif text-[18px] text-[#4B1E35] leading-snug">
                  {recipe.title}
                </span>
              </div>
              <span className="text-[12.5px] text-[#8A5A6E] whitespace-nowrap shrink-0 tabular-nums">
                {recipe.time} · {recipe.servings}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Soft blush illustrated steps preview section matching screenshot 104017 */}
      <section
        id="illustrated-steps"
        className="mt-16 sm:mt-24 bg-[#F7D9E3]/40 border-y border-[#F0D7DE] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C23B63]">
            From the illustrated pages
          </p>
          <h2 className="font-serif text-[36px] sm:text-[46px] text-[#4B1E35] leading-[1.08] mt-1.5 mb-8">
            {book.spotlightRecipe.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {book.stepCards.map((step) => (
              <div
                key={step.number}
                className="rounded-[20px] bg-white border border-[#F0D7DE] p-4 flex flex-row md:flex-col items-center md:items-stretch gap-4 shadow-sm"
              >
                <div className="w-28 md:w-full aspect-square md:aspect-[4/3] rounded-[14px] overflow-hidden shrink-0 bg-[#FFF7F3] border border-[#F0D7DE]/70">
                  <ResilientImage
                    src={step.image}
                    alt={step.title}
                    className={`w-full h-full object-cover ${step.objectPosition}`}
                  />
                </div>
                <div className="flex-1 min-w-0 md:pt-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[12px] font-semibold text-[#C23B63] tabular-nums">
                      {step.number}
                    </span>
                    <h3 className="font-serif text-[20px] text-[#4B1E35] leading-tight">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#8A5A6E]">
                    {step.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[18px] bg-white border-2 border-[#C23B63] p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-mimette">
            <div className="text-center sm:text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C23B63]">
                Best Value Bundle
              </p>
              <p className="font-serif text-[24px] text-[#4B1E35] mt-0.5">
                {BUNDLE.title} · <span className="text-[#C23B63]">{formatPrice(BUNDLE.price)}</span>{' '}
                <span className="text-[16px] text-[#8A5A6E] line-through">{formatPrice(BUNDLE.originalPrice)}</span>
              </p>
              <p className="text-[13.5px] text-[#8A5A6E]">
                Get {book.title} plus both companion cookbooks ({BUNDLE.recipeCount} recipes total).
              </p>
            </div>
            <button
              type="button"
              onClick={onAddBundle}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#4B1E35] text-[#FFF7F3] text-[14px] font-medium hover:bg-[#6A304E] transition-colors whitespace-nowrap"
            >
              Add the bundle →
            </button>
          </div>
        </div>
      </section>

      {/* Good to know FAQ accordion matching screenshot 104029 */}
      <div className="pt-16 sm:pt-24">
        <FaqAccordion items={FAQS} />
      </div>

      {/* Cross-sell "Find your next favorite." matching screenshot 104024 */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24">
        <div className="border-t border-[#F0D7DE] pt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <h2 className="font-serif text-[34px] sm:text-[42px] text-[#4B1E35] leading-tight">
              Find your next favorite.
            </h2>
            <button
              type="button"
              onClick={onAddBundle}
              className="self-start sm:self-auto text-[14px] font-medium text-[#4B1E35] border-b border-[#C23B63] pb-1 hover:text-[#C23B63] transition-colors whitespace-nowrap"
            >
              All 3 together · {formatPrice(BUNDLE.price)} →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl">
            {otherBooks.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onSelectBook(other.id)}
                className="group text-left rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C23B63] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF7F3]"
              >
                <div className="rounded-[18px] shadow-mimette transition-transform duration-300 group-hover:-translate-y-1">
                  <CoverShowcase book={other} compact />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-[23px] text-[#4B1E35] group-hover:text-[#C23B63] transition-colors">
                    {other.title}
                  </h3>
                  <span className="text-[14px] text-[#8A5A6E] tabular-nums whitespace-nowrap">
                    <span className="font-semibold text-[#C23B63]">{formatPrice(other.price)}</span> · {other.recipeCount} recipes
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tap-to-enlarge Lightbox with interactive zoom */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#4B1E35]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged cookbook preview"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0"
            aria-label="Close enlarged preview backdrop"
          />

          <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-30 flex items-center gap-2">
            {activeTab !== 'recipe' && (
              <button
                type="button"
                onClick={() => setLightboxZoomed((z) => !z)}
                className="px-4 h-11 rounded-full bg-white text-[#4B1E35] text-[13px] font-medium shadow-lg hover:bg-[#F7D9E3] transition-colors inline-flex items-center gap-1.5"
              >
                <ZoomIn className="w-4 h-4 text-[#C23B63]" />
                {lightboxZoomed ? 'Reset zoom' : 'Zoom in'}
              </button>
            )}
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="w-11 h-11 rounded-full bg-white text-[#4B1E35] flex items-center justify-center shadow-lg hover:bg-[#F7D9E3] transition-colors"
              aria-label="Close enlarged preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative z-20 w-full max-w-2xl max-h-[86vh] overflow-auto rounded-[20px] shadow-2xl bg-[#FFF7F3]">
            {activeTab === 'recipe' ? (
              <div className="w-full">{renderMainPreview()}</div>
            ) : (
              <button
                type="button"
                onClick={() => setLightboxZoomed((z) => !z)}
                className={`block w-full transition-transform duration-300 origin-top ${
                  lightboxZoomed ? 'scale-[1.65] cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
                aria-label={lightboxZoomed ? 'Zoom out illustration' : 'Zoom in illustration'}
              >
                <ResilientImage
                  src={
                    activeTab === 'ingredients'
                      ? PREVIEW_IMAGES.ingredients
                      : activeTab === 'steps-early'
                        ? PREVIEW_IMAGES.stepsEarly
                        : activeTab === 'steps-finish'
                          ? PREVIEW_IMAGES.stepsFinish
                          : book.coverImage
                  }
                  alt={book.coverAlt}
                  fallbackLabel={book.title}
                  className="w-full h-auto object-contain block"
                />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
