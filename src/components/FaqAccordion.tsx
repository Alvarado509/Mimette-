import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FaqItem } from '../data/catalog';

interface FaqAccordionProps {
  items: FaqItem[];
  title?: string;
}

export function FaqAccordion({ items, title = 'Good to know.' }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="max-w-3xl mx-auto px-5 sm:px-8 scroll-mt-24">
      <h2 className="font-serif text-[38px] sm:text-[46px] text-[#4B1E35] leading-[1.08] mb-8">
        {title}
      </h2>

      <div className="border-t border-[#F0D7DE]">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question} className="border-b border-[#F0D7DE]">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full py-5 flex items-center justify-between gap-4 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C23B63] rounded-sm"
              >
                <span className="text-[16px] sm:text-[17px] font-medium text-[#4B1E35] group-hover:text-[#C23B63] transition-colors">
                  {item.question}
                </span>
                <span className="shrink-0 text-[#4B1E35] group-hover:text-[#C23B63] transition-colors">
                  {isOpen ? (
                    <Minus className="w-5 h-5" strokeWidth={1.6} />
                  ) : (
                    <Plus className="w-5 h-5" strokeWidth={1.6} />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="pb-5 pr-8 text-[15px] leading-[1.68] text-[#8A5A6E]">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
