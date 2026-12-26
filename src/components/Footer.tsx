import { CURRENCIES, CurrencyCode, useCurrency } from '../context/CurrencyContext';

interface FooterProps {
  onGoHome: () => void;
  onSelectBook: (bookId: string) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenJournal: () => void;
  onOpenCart: () => void;
}

export function Footer({
  onGoHome,
  onSelectBook,
  onNavigateSection,
  onOpenJournal,
  onOpenCart,
}: FooterProps) {
  const { currency, setCurrency } = useCurrency();

  return (
    <footer className="bg-[#4B1E35] text-[#FFF7F3] mt-20 sm:mt-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FFF7F3]/15">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={onGoHome}
              className="font-serif text-[32px] font-semibold tracking-tight text-[#FFF7F3] leading-none"
            >
              Mimette<span className="text-[#E88CA8]">.</span>
            </button>
            <p className="mt-4 text-[15px] leading-relaxed text-[#F7D9E3]/85 max-w-sm">
              Less scrolling. More cooking. Illustrated digital cookbooks designed
              to look calm on your phone and joyful in your kitchen.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#E88CA8] mb-4">
              Cookbooks
            </p>
            <ul className="space-y-2.5 text-[15px] text-[#FFF7F3]/90">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectBook('pasta-night')}
                  className="hover:text-[#F7D9E3] transition-colors"
                >
                  Pasta Night
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectBook('protein-made-simple')}
                  className="hover:text-[#F7D9E3] transition-colors"
                >
                  Protein, Made Simple
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectBook('sweet-treats')}
                  className="hover:text-[#F7D9E3] transition-colors"
                >
                  Sweet Treats
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('bundle')}
                  className="hover:text-[#F7D9E3] transition-colors"
                >
                  The Mimette Bundle
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#E88CA8] mb-4">
              Explore
            </p>
            <ul className="space-y-2.5 text-[15px] text-[#FFF7F3]/90">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('free-ebook')}
                  className="hover:text-[#F7D9E3] transition-colors"
                >
                  Free starter ebook
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenJournal}
                  className="hover:text-[#F7D9E3] transition-colors"
                >
                  Journal &amp; Blog
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('faq')}
                  className="hover:text-[#F7D9E3] transition-colors"
                >
                  Good to know (FAQ)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="hover:text-[#F7D9E3] transition-colors"
                >
                  Your shopping bag
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#F7D9E3]/70">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
            <p>© {new Date().getFullYear()} Mimette. All rights reserved.</p>
            <p className="text-[#F7D9E3]/55">Digital cookbooks for home cooks.</p>
          </div>

          {/* Multi-currency selector */}
          <div className="flex items-center gap-2">
            <label htmlFor="currency-select" className="text-[12px] text-[#F7D9E3]/75">
              Currency:
            </label>
            <select
              id="currency-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-[#6A304E] text-[#FFF7F3] border border-[#FFF7F3]/20 rounded-full px-3 py-1.5 text-[12.5px] font-medium focus:outline-none focus:ring-2 focus:ring-[#E88CA8]"
            >
              {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                <option key={code} value={code}>
                  {CURRENCIES[code].label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
}
