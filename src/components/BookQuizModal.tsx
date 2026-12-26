import { useEffect, useState } from 'react';
import { X, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { BOOKS, BUNDLE, BookProduct } from '../data/catalog';
import { ResilientImage } from './CoverShowcase';
import { useCurrency } from '../context/CurrencyContext';

interface BookQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBook: (bookId: string) => void;
  onAddBook: (book: BookProduct) => void;
  onAddBundle: () => void;
}

const QUESTIONS = [
  {
    step: '01 / 03',
    question: 'What sounds best to make first?',
    options: [
      { id: 'pasta', label: 'Silky, cozy bowls of pasta', sub: 'Tomato, lemon butter, creamy sauces' },
      { id: 'protein', label: 'Balanced weeknight dinners', sub: 'Herb chicken, salmon, tofu & steak' },
      { id: 'sweet', label: 'Something sweet & bakery-style', sub: 'Tartlets, madeleines & cookies' },
      { id: 'all', label: 'Honestly, a little bit of everything', sub: 'Dinners plus weekend bakes' },
    ],
  },
  {
    step: '02 / 03',
    question: 'How much time do you usually have?',
    options: [
      { id: 'fast', label: 'Under 25 minutes', sub: 'One pan, calm cleanup' },
      { id: 'medium', label: '30 to 40 minutes', sub: 'Relaxed evening rhythm' },
      { id: 'weekend', label: 'An unhurried afternoon', sub: 'Whisking, baking, plating' },
    ],
  },
  {
    step: '03 / 03',
    question: 'Who are you usually cooking for?',
    options: [
      { id: 'small', label: 'Just me or two', sub: 'Cozy small batches' },
      { id: 'table', label: 'Three to four around the table', sub: 'Weeknight dinners to share' },
      { id: 'host', label: 'Hosting friends & family', sub: 'Mains plus a pretty dessert' },
    ],
  },
];

export function BookQuizModal({
  isOpen,
  onClose,
  onSelectBook,
  onAddBook,
  onAddBundle,
}: BookQuizModalProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const { formatPrice } = useCurrency();

  useEffect(() => {
    if (!isOpen) {
      const t = setTimeout(() => {
        setStepIdx(0);
        setAnswers([]);
      }, 200);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChoose = (optionId: string) => {
    const next = [...answers];
    next[stepIdx] = optionId;
    setAnswers(next);
    setStepIdx(stepIdx + 1);
  };

  const isResult = stepIdx >= QUESTIONS.length;

  const getRecommendation = (): { type: 'bundle' } | { type: 'book'; book: BookProduct } => {
    const [craving, , audience] = answers;
    if (craving === 'all' || audience === 'host') {
      return { type: 'bundle' };
    }
    if (craving === 'pasta') return { type: 'book', book: BOOKS[0] };
    if (craving === 'protein') return { type: 'book', book: BOOKS[1] };
    if (craving === 'sweet') return { type: 'book', book: BOOKS[2] };
    return { type: 'bundle' };
  };

  const rec = isResult ? getRecommendation() : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4B1E35]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Find your cookbook quiz"
    >
      <button
        type="button"
        onClick={onClose}
        className="fixed inset-0"
        aria-label="Close quiz"
      />

      <div className="relative z-10 w-full max-w-lg bg-[#FFF7F3] rounded-[24px] border border-[#F0D7DE] shadow-mimette-lg p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C23B63]">
            {isResult ? 'Your Match' : `Quick Match · ${QUESTIONS[stepIdx].step}`}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#8A5A6E] hover:bg-[#F7D9E3]/60 hover:text-[#4B1E35] transition-colors"
            aria-label="Close quiz"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 rounded-full bg-[#F0D7DE] overflow-hidden mb-7">
          <div
            className="h-full bg-[#C23B63] rounded-full transition-all duration-300"
            style={{ width: `${Math.min(((stepIdx) / QUESTIONS.length) * 100, 100)}%` }}
          />
        </div>

        {!isResult ? (
          <div>
            <h2 className="font-serif text-[30px] sm:text-[34px] text-[#4B1E35] leading-[1.12]">
              {QUESTIONS[stepIdx].question}
            </h2>

            <div className="mt-6 space-y-3">
              {QUESTIONS[stepIdx].options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleChoose(opt.id)}
                  className="w-full text-left p-4 rounded-[16px] bg-white border border-[#F0D7DE] hover:border-[#C23B63] hover:shadow-sm transition-all flex items-center justify-between gap-3 group"
                >
                  <div>
                    <p className="text-[15.5px] font-medium text-[#4B1E35] group-hover:text-[#C23B63] transition-colors">
                      {opt.label}
                    </p>
                    <p className="text-[13px] text-[#8A5A6E] mt-0.5">{opt.sub}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8A5A6E] group-hover:text-[#C23B63] shrink-0" />
                </button>
              ))}
            </div>

            {stepIdx > 0 && (
              <button
                type="button"
                onClick={() => setStepIdx(stepIdx - 1)}
                className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#8A5A6E] hover:text-[#4B1E35] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous question
              </button>
            )}
          </div>
        ) : rec?.type === 'bundle' ? (
          <div className="text-center">
            <div className="flex items-center justify-center my-3">
              {BOOKS.map((book, idx) => (
                <div
                  key={book.id}
                  className={`w-24 aspect-[3/4] rounded-[12px] overflow-hidden border-2 border-white book-shadow ${
                    idx === 0 ? '-rotate-8 translate-x-3' : idx === 2 ? 'rotate-8 -translate-x-3' : 'z-10 -translate-y-2'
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

            <h2 className="font-serif text-[32px] text-[#4B1E35] mt-5 leading-tight">
              {BUNDLE.title}
            </h2>
            <p className="text-[15px] text-[#8A5A6E] mt-2 leading-relaxed">
              Based on your answers, having all three illustrated cookbooks on
              your phone fits your kitchen best—weeknight pasta, balanced mains,
              and weekend bakes together.
            </p>

            <div className="mt-5 flex items-baseline justify-center gap-2.5 tabular-nums">
              <span className="text-[18px] text-[#8A5A6E] line-through">
                {formatPrice(BUNDLE.originalPrice)}
              </span>
              <span className="text-[36px] font-semibold text-[#C23B63] leading-none">
                {formatPrice(BUNDLE.price)}
              </span>
              <span className="text-[13px] text-[#8A5A6E]">· 45 recipes</span>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onAddBundle();
              }}
              className="mt-6 w-full py-4 px-6 rounded-full bg-[#C23B63] text-[#FFF7F3] text-[15px] font-medium shadow-raspberry hover:bg-[#A93055] transition-all flex items-center justify-center gap-2"
            >
              Add the bundle · {formatPrice(BUNDLE.price)}
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setStepIdx(0);
                setAnswers([]);
              }}
              className="mt-4 text-[13px] font-medium text-[#8A5A6E] hover:text-[#4B1E35] transition-colors"
            >
              Retake quiz
            </button>
          </div>
        ) : rec?.type === 'book' ? (
          <div className="text-center">
            <div className="mx-auto w-36 aspect-[3/4] rounded-[16px] overflow-hidden book-shadow border-2 border-white">
              <ResilientImage
                src={rec.book.coverImage}
                alt={rec.book.title}
                className="w-full h-full object-cover"
              />
            </div>

            <h2 className="font-serif text-[34px] text-[#4B1E35] mt-5 leading-tight">
              {rec.book.title}
            </h2>
            <p className="text-[15px] text-[#8A5A6E] mt-2 leading-relaxed">
              {rec.book.shortTagline} It includes {rec.book.recipeCount} illustrated
              recipes and both phone &amp; print PDF editions.
            </p>

            <div className="mt-5 flex items-center justify-center gap-3 text-[14px] text-[#4B1E35]">
              <span className="inline-flex items-center gap-1">
                <Check className="w-4 h-4 text-[#C23B63]" />
                {rec.book.specs.time}
              </span>
              <span aria-hidden="true" className="text-[#E88CA8]">·</span>
              <span className="inline-flex items-center gap-1">
                <Check className="w-4 h-4 text-[#C23B63]" />
                {rec.book.specs.servings}
              </span>
            </div>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  onAddBook(rec.book);
                  onClose();
                }}
                className="w-full py-4 px-6 rounded-full bg-[#C23B63] text-[#FFF7F3] text-[15px] font-medium shadow-raspberry hover:bg-[#A93055] transition-all flex items-center justify-center gap-2"
              >
                Add to bag · {formatPrice(rec.book.price)}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSelectBook(rec.book.id);
                }}
                className="w-full py-3 px-6 rounded-full border border-[#F0D7DE] bg-white text-[#4B1E35] text-[14px] font-medium hover:border-[#C23B63] hover:text-[#C23B63] transition-colors"
              >
                Preview {rec.book.title}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setStepIdx(0);
                setAnswers([]);
              }}
              className="mt-4 text-[13px] font-medium text-[#8A5A6E] hover:text-[#4B1E35] transition-colors"
            >
              Retake quiz
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
