import { useState, useEffect, FormEvent } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  Check,
  Download,
  ArrowRight,
  ShoppingBag,
  Heart,
  Gift,
  Tag,
} from 'lucide-react';
import { BOOKS, BUNDLE, BookProduct, CartItem } from '../data/catalog';
import { ResilientImage } from './CoverShowcase';
import { useCurrency } from '../context/CurrencyContext';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  wishlistIds: string[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onUpgradeToBundle: () => void;
  onClearCart: () => void;
  onExploreBooks: () => void;
  onAddBook: (book: BookProduct) => void;
  onToggleWishlist: (bookId: string) => void;
  onSelectBook: (bookId: string) => void;
}

const PROMO_CODES: Record<string, { percent: number; minUsd: number; label: string }> = {
  MIMETTE10: { percent: 10, minUsd: 0, label: '10% off your order' },
  WELCOME15: { percent: 15, minUsd: 25, label: '15% off orders $25+' },
};

export function CartDrawer({
  isOpen,
  items,
  wishlistIds,
  onClose,
  onUpdateQty,
  onRemove,
  onUpgradeToBundle,
  onClearCart,
  onExploreBooks,
  onAddBook,
  onToggleWishlist,
  onSelectBook,
}: CartDrawerProps) {
  const { formatPrice } = useCurrency();
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [activeTab, setActiveTab] = useState<'bag' | 'saved'>('bag');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isGift, setIsGift] = useState(false);
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [purchasedItems, setPurchasedItems] = useState<CartItem[]>([]);
  const [confirmedGift, setConfirmedGift] = useState<{
    name: string;
    email: string;
    note: string;
  } | null>(null);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => {
        if (step === 'confirmed') {
          setStep('bag');
          setActiveTab('bag');
          setEmail('');
          setEmailError('');
          setIsGift(false);
          setRecipientName('');
          setRecipientEmail('');
          setGiftNote('');
          setPromoInput('');
          setAppliedPromo(null);
          setPromoError('');
          setConfirmedGift(null);
          setDownloadedId(null);
        }
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [isOpen, step]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const savedBooks = BOOKS.filter((b) => wishlistIds.includes(b.id));
  const bagItemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const promoRule = appliedPromo ? PROMO_CODES[appliedPromo] : null;
  const isPromoValid = promoRule && subtotal >= promoRule.minUsd;
  const discountAmount = isPromoValid ? (subtotal * promoRule.percent) / 100 : 0;
  const total = Math.max(0, subtotal - discountAmount);

  const hasBundle = items.some((item) => item.type === 'bundle');
  const individualBooksCount = items
    .filter((item) => item.type === 'book')
    .reduce((sum, item) => sum + item.quantity, 0);
  const showBundleUpsell = !hasBundle && individualBooksCount > 0;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    const rule = PROMO_CODES[code];
    if (!rule) {
      setPromoError('Unknown code. Try MIMETTE10 or WELCOME15.');
      return;
    }
    if (subtotal < rule.minUsd) {
      setPromoError(`This code applies to orders of ${formatPrice(rule.minUsd)} or more.`);
      return;
    }
    setAppliedPromo(code);
    setPromoError('');
    setPromoInput('');
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address for your PDF links.');
      return;
    }
    if (isGift) {
      const rEmail = recipientEmail.trim();
      if (!recipientName.trim() || !rEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rEmail)) {
        setEmailError('Please enter a recipient name and valid email for the gift card.');
        return;
      }
      setConfirmedGift({
        name: recipientName.trim(),
        email: rEmail,
        note: giftNote.trim() || 'Enjoy these illustrated recipes!',
      });
    } else {
      setConfirmedGift(null);
    }
    setEmailError('');
    const num = `MM-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(num);
    setPurchasedItems([...items]);
    onClearCart();
    setStep('confirmed');
  };

  const handleSimulatedDownload = (id: string) => {
    setDownloadedId(id);
    setTimeout(() => {
      setDownloadedId((current) => (current === id ? null : current));
    }, 2400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag and saved books"
    >
      <button
        type="button"
        onClick={onClose}
        className="fixed inset-0 bg-[#4B1E35]/40 backdrop-blur-[2px] transition-opacity"
        aria-label="Close shopping bag"
      />

      <div className="relative z-10 w-full max-w-md bg-[#FFF7F3] h-full flex flex-col shadow-mimette-lg border-l border-[#F0D7DE]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#F0D7DE] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-[24px] text-[#4B1E35] leading-tight">
              {step === 'bag' && (activeTab === 'bag' ? 'Your Bag' : 'Saved Books')}
              {step === 'checkout' && 'Instant Delivery'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
            {step === 'bag' && activeTab === 'bag' && items.length > 0 && (
              <p className="text-[12.5px] text-[#8A5A6E] mt-0.5 tabular-nums">
                {bagItemCount} {bagItemCount === 1 ? 'item' : 'items'} · Instant PDF
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#4B1E35] hover:bg-[#F7D9E3]/60 transition-colors"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Bag / Saved tabs */}
        {step === 'bag' && (
          <div className="px-6 pt-3 pb-0 border-b border-[#F0D7DE] flex gap-6 bg-white/60">
            <button
              type="button"
              onClick={() => setActiveTab('bag')}
              className={`pb-3 text-[14px] font-medium border-b-2 transition-colors ${
                activeTab === 'bag'
                  ? 'border-[#C23B63] text-[#4B1E35]'
                  : 'border-transparent text-[#8A5A6E] hover:text-[#4B1E35]'
              }`}
            >
              Bag ({bagItemCount})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('saved')}
              className={`pb-3 text-[14px] font-medium border-b-2 transition-colors inline-flex items-center gap-1.5 ${
                activeTab === 'saved'
                  ? 'border-[#C23B63] text-[#4B1E35]'
                  : 'border-transparent text-[#8A5A6E] hover:text-[#4B1E35]'
              }`}
            >
              <Heart className="w-3.5 h-3.5 text-[#C23B63]" />
              Saved ({savedBooks.length})
            </button>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'confirmed' ? (
            <div className="space-y-6">
              <div className="rounded-[18px] bg-white border border-[#F0D7DE] p-6 text-center shadow-mimette">
                <div className="w-12 h-12 rounded-full bg-[#F7D9E3] text-[#C23B63] flex items-center justify-center mx-auto mb-4">
                  <Check className="w-6 h-6" strokeWidth={2.2} />
                </div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C23B63]">
                  Order #{orderNumber}
                </p>
                <h3 className="font-serif text-[26px] text-[#4B1E35] mt-1">
                  {confirmedGift ? 'Your gift is ready!' : 'Happy cooking!'}
                </h3>
                <p className="text-[14px] text-[#8A5A6E] mt-2 leading-relaxed">
                  Preview receipt prepared for{' '}
                  <span className="text-[#4B1E35] font-medium">{email}</span>.
                  Download links below represent instant PDF delivery.
                </p>
              </div>

              {confirmedGift && (
                <div className="rounded-[20px] bg-[#4B1E35] text-[#FFF7F3] p-6 shadow-mimette text-center space-y-2">
                  <Gift className="w-6 h-6 text-[#E88CA8] mx-auto" strokeWidth={1.6} />
                  <p className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#F7D9E3]">
                    Digital Gift Card · For {confirmedGift.name}
                  </p>
                  <p className="font-serif italic text-[20px] leading-snug pt-1">
                    &ldquo;{confirmedGift.note}&rdquo;
                  </p>
                  <p className="text-[12px] text-[#F7D9E3]/75 pt-1">
                    Sent to {confirmedGift.email}
                  </p>
                </div>
              )}

              <div className="space-y-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8A5A6E]">
                  Your Editions
                </p>
                {purchasedItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[16px] bg-white border border-[#F0D7DE] p-4 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="font-serif text-[17px] text-[#4B1E35] truncate">
                        {item.title}
                      </p>
                      <p className="text-[12px] text-[#8A5A6E]">{item.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSimulatedDownload(item.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#4B1E35] text-[#FFF7F3] text-[12px] font-medium hover:bg-[#6A304E] transition-colors whitespace-nowrap shrink-0"
                    >
                      {downloadedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Ready
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          PDF
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : step === 'bag' && activeTab === 'saved' ? (
            savedBooks.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#F7D9E3]/60 flex items-center justify-center mb-5">
                  <Heart className="w-7 h-7 text-[#C23B63]" strokeWidth={1.6} />
                </div>
                <h3 className="font-serif text-[24px] text-[#4B1E35]">
                  No saved books yet
                </h3>
                <p className="text-[15px] text-[#8A5A6E] mt-2 max-w-[260px]">
                  Tap the heart icon on any cookbook to bookmark it here for later.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onExploreBooks();
                  }}
                  className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#C23B63] text-[#FFF7F3] text-[15px] font-medium shadow-raspberry hover:bg-[#A93055] transition-all"
                >
                  Browse cookbooks
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {savedBooks.map((book) => (
                  <div
                    key={book.id}
                    className="rounded-[18px] bg-white border border-[#F0D7DE] p-3.5 flex gap-4 items-center"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectBook(book.id);
                      }}
                      className="w-16 aspect-[3/4] rounded-[10px] overflow-hidden shrink-0 bg-[#F7D9E3]"
                    >
                      <ResilientImage
                        src={book.coverImage}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    </button>
                    <div className="flex-1 min-w-0">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectBook(book.id);
                        }}
                        className="font-serif text-[18px] text-[#4B1E35] hover:text-[#C23B63] transition-colors truncate block"
                      >
                        {book.title}
                      </button>
                      <p className="text-[13px] text-[#8A5A6E] tabular-nums">
                        <span className="font-semibold text-[#C23B63]">{formatPrice(book.price)}</span> · {book.recipeCount} recipes
                      </p>
                      <div className="mt-2.5 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            onAddBook(book);
                            setActiveTab('bag');
                          }}
                          className="px-3.5 py-1.5 rounded-full bg-[#4B1E35] text-[#FFF7F3] text-[12px] font-medium hover:bg-[#6A304E] transition-colors"
                        >
                          Move to bag
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleWishlist(book.id)}
                          className="text-[12px] text-[#8A5A6E] hover:text-[#C23B63] transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#F7D9E3]/60 flex items-center justify-center mb-5">
                <ShoppingBag className="w-7 h-7 text-[#C23B63]" strokeWidth={1.6} />
              </div>
              <h3 className="font-serif text-[24px] text-[#4B1E35]">
                Your bag is empty
              </h3>
              <p className="text-[15px] text-[#8A5A6E] mt-2 max-w-[260px]">
                Pick an illustrated cookbook—or bundle all three and save {formatPrice(BUNDLE.originalPrice - BUNDLE.price)}.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExploreBooks();
                }}
                className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#C23B63] text-[#FFF7F3] text-[15px] font-medium shadow-raspberry hover:bg-[#A93055] transition-all"
              >
                Explore the cookbooks
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="mimette-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-5">
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="text-[13px] font-medium text-[#8A5A6E] hover:text-[#4B1E35] transition-colors"
              >
                ← Back to bag
              </button>

              <div className="rounded-[18px] bg-white border border-[#F0D7DE] p-5 space-y-4">
                <div>
                  <label
                    htmlFor="delivery-email"
                    className="block text-[13px] font-medium text-[#4B1E35] mb-2"
                  >
                    Your email for receipt &amp; PDF links
                  </label>
                  <input
                    id="delivery-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-[14px] border border-[#F0D7DE] bg-[#FFF7F3] text-[#4B1E35] placeholder:text-[#8A5A6E]/60 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#C23B63]/40 focus:border-[#C23B63]"
                  />
                </div>

                {/* Gift-a-cookbook toggle */}
                <div className="pt-3 border-t border-[#F0D7DE]">
                  <button
                    type="button"
                    onClick={() => setIsGift((prev) => !prev)}
                    aria-pressed={isGift}
                    className="w-full flex items-center justify-between gap-3 py-1 text-left"
                  >
                    <span className="inline-flex items-center gap-2 text-[14px] font-medium text-[#4B1E35]">
                      <Gift className="w-4 h-4 text-[#C23B63]" />
                      Send this order as a gift
                    </span>
                    <span
                      className={`w-10 h-6 rounded-full transition-colors p-0.5 flex items-center ${
                        isGift ? 'bg-[#C23B63] justify-end' : 'bg-[#F0D7DE] justify-start'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                    </span>
                  </button>

                  {isGift && (
                    <div className="mt-4 space-y-3">
                      <input
                        type="text"
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        placeholder="Recipient's first name"
                        className="w-full px-4 py-2.5 rounded-[12px] border border-[#F0D7DE] bg-[#FFF7F3] text-[14px] text-[#4B1E35] placeholder:text-[#8A5A6E]/60 focus:outline-none focus:border-[#C23B63]"
                      />
                      <input
                        type="email"
                        value={recipientEmail}
                        onChange={(e) => setRecipientEmail(e.target.value)}
                        placeholder="Recipient's email address"
                        className="w-full px-4 py-2.5 rounded-[12px] border border-[#F0D7DE] bg-[#FFF7F3] text-[14px] text-[#4B1E35] placeholder:text-[#8A5A6E]/60 focus:outline-none focus:border-[#C23B63]"
                      />
                      <textarea
                        rows={2}
                        value={giftNote}
                        onChange={(e) => setGiftNote(e.target.value)}
                        placeholder="Write a short note for their digital gift card..."
                        className="w-full px-4 py-2.5 rounded-[12px] border border-[#F0D7DE] bg-[#FFF7F3] text-[14px] text-[#4B1E35] placeholder:text-[#8A5A6E]/60 focus:outline-none focus:border-[#C23B63] resize-none"
                      />
                    </div>
                  )}
                </div>

                {emailError && (
                  <p className="text-[13px] text-[#C23B63]">{emailError}</p>
                )}

                <p className="text-[12.5px] text-[#8A5A6E] leading-relaxed">
                  Demo storefront checkout: no real payment is charged. Submitting
                  generates a preview receipt.
                </p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#F0D7DE]">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8A5A6E] mb-3">
                  Summary
                </p>
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between text-[14px]"
                  >
                    <span className="text-[#4B1E35]">
                      {item.title}
                      {item.quantity > 1 ? ` × ${item.quantity}` : ''}
                    </span>
                    <span className="tabular-nums text-[#4B1E35] font-medium">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
                {isPromoValid && appliedPromo && (
                  <div className="flex items-center justify-between text-[14px] text-[#C23B63]">
                    <span>Promo ({appliedPromo})</span>
                    <span className="tabular-nums">−{formatPrice(discountAmount, true)}</span>
                  </div>
                )}
              </div>
            </form>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 pb-5 border-b border-[#F0D7DE] last:border-b-0"
                >
                  {item.type === 'bundle' ? (
                    <div className="w-20 aspect-[3/4] rounded-[12px] bg-[#4B1E35] p-1.5 shrink-0 flex flex-col justify-center gap-1 overflow-hidden">
                      <div className="grid grid-cols-3 gap-0.5 h-full">
                        {BOOKS.map((book) => (
                          <div key={book.id} className="rounded-[4px] overflow-hidden h-full">
                            <ResilientImage
                              src={book.coverImage}
                              alt={book.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="w-20 aspect-[3/4] rounded-[12px] overflow-hidden shrink-0 bg-[#F7D9E3]">
                      <ResilientImage
                        src={item.image || BOOKS[0].coverImage}
                        alt={item.title}
                        fallbackLabel={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-[18px] text-[#4B1E35] leading-snug">
                          {item.title}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          className="text-[#8A5A6E] hover:text-[#C23B63] transition-colors p-1 -mr-1"
                          aria-label={`Remove ${item.title}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[13px] text-[#8A5A6E] mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#F0D7DE] rounded-full bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="w-8 h-8 flex items-center justify-center text-[#4B1E35] hover:text-[#C23B63] transition-colors"
                          aria-label={`Decrease quantity of ${item.title}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-[13px] font-medium tabular-nums text-[#4B1E35]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#4B1E35] hover:text-[#C23B63] transition-colors"
                          aria-label={`Increase quantity of ${item.title}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-[16px] font-semibold text-[#C23B63] tabular-nums">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo code field */}
              <div className="pt-2">
                {appliedPromo && isPromoValid ? (
                  <div className="rounded-[14px] bg-[#FDF0F4] border border-[#C23B63]/40 px-4 py-2.5 flex items-center justify-between gap-2 text-[13px]">
                    <span className="inline-flex items-center gap-1.5 text-[#4B1E35] font-medium">
                      <Tag className="w-3.5 h-3.5 text-[#C23B63]" />
                      {appliedPromo} · {promoRule?.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAppliedPromo(null)}
                      className="text-[#C23B63] hover:text-[#4B1E35] font-medium"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value);
                          if (promoError) setPromoError('');
                        }}
                        placeholder="Promo code (e.g. MIMETTE10)"
                        className="flex-1 px-3.5 py-2.5 rounded-[12px] border border-[#F0D7DE] bg-white text-[13.5px] text-[#4B1E35] placeholder:text-[#8A5A6E]/60 focus:outline-none focus:border-[#C23B63]"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="px-4 py-2.5 rounded-[12px] bg-[#4B1E35] text-[#FFF7F3] text-[13px] font-medium hover:bg-[#6A304E] transition-colors shrink-0"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && (
                      <p className="text-[12px] text-[#C23B63] px-1">{promoError}</p>
                    )}
                  </div>
                )}
              </div>

              {showBundleUpsell && (
                <div className="rounded-[18px] bg-white border-2 border-[#C23B63] p-5 shadow-mimette">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C23B63]">
                    Best Value Upgrade
                  </p>
                  <p className="font-serif text-[20px] text-[#4B1E35] mt-1">
                    {BUNDLE.title}
                  </p>
                  <p className="text-[13px] text-[#8A5A6E] mt-1">
                    Get all 3 cookbooks (45 recipes) together for{' '}
                    <span className="line-through">{formatPrice(BUNDLE.originalPrice)}</span>{' '}
                    <span className="font-semibold text-[#C23B63]">{formatPrice(BUNDLE.price)}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={onUpgradeToBundle}
                    className="mt-4 w-full py-2.5 px-4 rounded-full bg-[#4B1E35] text-[#FFF7F3] text-[14px] font-medium hover:bg-[#6A304E] transition-colors"
                  >
                    Switch to the bundle · {formatPrice(BUNDLE.price)} →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {step !== 'confirmed' && activeTab === 'bag' && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#F0D7DE] bg-white/80 space-y-4">
            <div className="space-y-1.5 text-[14px]">
              <div className="flex justify-between text-[#8A5A6E]">
                <span>Digital delivery</span>
                <span>Instant PDF · Free</span>
              </div>
              {isPromoValid && appliedPromo && (
                <div className="flex justify-between text-[#C23B63]">
                  <span>Discount ({appliedPromo})</span>
                  <span className="tabular-nums">−{formatPrice(discountAmount, true)}</span>
                </div>
              )}
              <div className="flex justify-between text-[17px] font-semibold text-[#4B1E35] pt-1">
                <span>Total</span>
                <span className="tabular-nums text-[#C23B63]">
                  {formatPrice(total, discountAmount > 0)}
                </span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 px-6 rounded-full bg-[#C23B63] text-[#FFF7F3] text-[15px] font-medium shadow-raspberry hover:bg-[#A93055] hover:shadow-raspberry-hover transition-all flex items-center justify-center gap-2"
              >
                Checkout · {formatPrice(total, discountAmount > 0)}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                form="mimette-checkout-form"
                className="w-full py-3.5 px-6 rounded-full bg-[#C23B63] text-[#FFF7F3] text-[15px] font-medium shadow-raspberry hover:bg-[#A93055] hover:shadow-raspberry-hover transition-all flex items-center justify-center gap-2"
              >
                {isGift ? 'Send gift order' : 'Complete order'} · {formatPrice(total, discountAmount > 0)}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {step === 'confirmed' && (
          <div className="px-6 py-5 border-t border-[#F0D7DE] bg-white/80">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3.5 px-6 rounded-full bg-[#C23B63] text-[#FFF7F3] text-[15px] font-medium shadow-raspberry hover:bg-[#A93055] transition-all"
            >
              Continue browsing
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
