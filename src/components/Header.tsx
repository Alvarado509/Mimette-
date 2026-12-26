import { useState } from 'react';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onGoHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenJournal: () => void;
  onOpenSearch: () => void;
  onOpenQuiz: () => void;
  onOpenCart: () => void;
}

export function Header({
  cartCount,
  onGoHome,
  onNavigateSection,
  onOpenJournal,
  onOpenSearch,
  onOpenQuiz,
  onOpenCart,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuLink = (action: () => void) => {
    setMenuOpen(false);
    action();
  };

  return (
    <>
      <div className="bg-[#4B1E35] text-[#FFF7F3] px-4 py-2 text-center">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-[10.5px] sm:text-[11px] font-medium tracking-[0.18em] uppercase">
          <span>Illustrated Cookbooks</span>
          <span aria-hidden="true" className="text-[#E88CA8]">·</span>
          <button
            type="button"
            onClick={() => onNavigateSection('bundle')}
            className="underline underline-offset-4 decoration-[#E88CA8]/80 hover:text-[#F7D9E3] transition-colors"
          >
            Instant PDF · No subscription
          </button>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-[#FFF7F3]/95 backdrop-blur-md border-b border-[#F0D7DE]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand mark */}
          <button
            type="button"
            onClick={() => handleMenuLink(onGoHome)}
            className="font-serif text-[27px] sm:text-[31px] font-semibold tracking-tight text-[#4B1E35] leading-none whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C23B63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF7F3] rounded-md"
            aria-label="Mimette home"
          >
            Mimette<span className="text-[#C23B63]">.</span>
          </button>

          {/* Zone 2: Desktop inline navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#4B1E35]"
          >
            <button
              type="button"
              onClick={() => onNavigateSection('books')}
              className="hover:text-[#C23B63] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C23B63]"
            >
              Books
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('look-inside')}
              className="hover:text-[#C23B63] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C23B63]"
            >
              Look inside
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('bundle')}
              className="hover:text-[#C23B63] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C23B63]"
            >
              Bundle
            </button>
            <button
              type="button"
              onClick={onOpenJournal}
              className="hover:text-[#C23B63] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C23B63]"
            >
              Journal
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('faq')}
              className="hover:text-[#C23B63] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C23B63]"
            >
              FAQ
            </button>
          </nav>

          {/* Zone 3: Search + Bag + mobile menu trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#4B1E35] hover:bg-[#F7D9E3]/60 hover:text-[#C23B63] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C23B63]"
              aria-label="Search cookbooks, menus, and journal"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-1.5 text-[#4B1E35] hover:text-[#C23B63] transition-colors whitespace-nowrap shrink-0 py-1.5 px-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C23B63]"
              aria-label={`Open cart with ${cartCount} items`}
            >
              <ShoppingBag className="w-[19px] h-[19px] text-[#4B1E35]" strokeWidth={1.7} />
              <span className="hidden sm:inline text-[14px] font-medium">Cart</span>
              <span className="tabular-nums text-[14px] font-medium text-[#C23B63]">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden w-10 h-10 rounded-full flex items-center justify-center bg-[#F7D9E3]/65 text-[#4B1E35] hover:bg-[#F7D9E3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C23B63]"
            >
              {menuOpen ? <X className="w-5 h-5" strokeWidth={1.8} /> : <Menu className="w-5 h-5" strokeWidth={1.8} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown drawer */}
        {menuOpen && (
          <div className="md:hidden border-t border-[#F0D7DE] bg-[#FFF7F3] px-6 py-4 shadow-mimette">
            <nav aria-label="Mobile navigation" className="flex flex-col text-[16px] font-medium text-[#4B1E35]">
              <button
                type="button"
                onClick={() => handleMenuLink(() => onNavigateSection('books'))}
                className="py-3.5 text-left border-b border-[#F0D7DE]/70 hover:text-[#C23B63] transition-colors"
              >
                The cookbooks
              </button>
              <button
                type="button"
                onClick={() => handleMenuLink(onOpenQuiz)}
                className="py-3.5 text-left border-b border-[#F0D7DE]/70 text-[#C23B63] transition-colors"
              >
                Find my cookbook (quiz)
              </button>
              <button
                type="button"
                onClick={() => handleMenuLink(() => onNavigateSection('look-inside'))}
                className="py-3.5 text-left border-b border-[#F0D7DE]/70 hover:text-[#C23B63] transition-colors"
              >
                Look inside
              </button>
              <button
                type="button"
                onClick={() => handleMenuLink(() => onNavigateSection('bundle'))}
                className="py-3.5 text-left border-b border-[#F0D7DE]/70 hover:text-[#C23B63] transition-colors"
              >
                The Mimette Bundle
              </button>
              <button
                type="button"
                onClick={() => handleMenuLink(onOpenJournal)}
                className="py-3.5 text-left border-b border-[#F0D7DE]/70 hover:text-[#C23B63] transition-colors"
              >
                Journal &amp; Blog
              </button>
              <button
                type="button"
                onClick={() => handleMenuLink(() => onNavigateSection('faq'))}
                className="py-3.5 text-left hover:text-[#C23B63] transition-colors"
              >
                Good to know
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
