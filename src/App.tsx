import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { BLOG_POSTS, BOOKS, BUNDLE, BookProduct, CartItem } from './data/catalog';
import { CurrencyProvider } from './context/CurrencyContext';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ProductPage } from './components/ProductPage';
import { JournalPage } from './components/BlogView';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { BookQuizModal } from './components/BookQuizModal';
import { FlipbookModal } from './components/FlipbookModal';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'mimette_cart_v1';
const WISHLIST_KEY = 'mimette_wishlist_v1';

type ViewState =
  | { kind: 'home' }
  | { kind: 'product'; bookId: string }
  | { kind: 'journal'; postId: string | null };

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function StoreShell() {
  const [view, setView] = useState<ViewState>({ kind: 'home' });
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadInitialWishlist);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [flipbookBook, setFlipbookBook] = useState<BookProduct | null>(null);
  const [isFlipbookOpen, setIsFlipbookOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const activeBook =
    view.kind === 'product'
      ? BOOKS.find((b) => b.id === view.bookId) ?? null
      : null;

  const activePost =
    view.kind === 'journal' && view.postId
      ? BLOG_POSTS.find((p) => p.id === view.postId) ?? null
      : null;

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const showToast = (message: string) => setToastMessage(message);

  const handleToggleWishlist = (bookId: string) => {
    const book = BOOKS.find((b) => b.id === bookId);
    setWishlistIds((prev) => {
      const exists = prev.includes(bookId);
      if (exists) {
        if (book) showToast(`Removed ${book.title} from saved`);
        return prev.filter((id) => id !== bookId);
      }
      if (book) showToast(`Saved ${book.title} for later`);
      return [...prev, bookId];
    });
  };

  const handleGoHome = () => {
    setView({ kind: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBook = (bookId: string) => {
    setView({ kind: 'product', bookId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenJournal = () => {
    setView({ kind: 'journal', postId: null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPost = (postId: string | null) => {
    setView({ kind: 'journal', postId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenFlipbook = (book?: BookProduct) => {
    setFlipbookBook(book ?? BOOKS[0]);
    setIsFlipbookOpen(true);
  };

  const handleNavigateSection = (sectionId: string) => {
    if (view.kind !== 'home') {
      setView({ kind: 'home' });
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddBook = (book: BookProduct) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === book.id);
      if (existing) {
        return prev.map((item) =>
          item.id === book.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: book.id,
          type: 'book',
          title: book.title,
          subtitle: `${book.recipeCount} recipes · Instant PDF`,
          price: book.price,
          quantity: 1,
          image: book.coverImage,
          theme: book.theme,
        },
      ];
    });
    showToast(`${book.title} added to your bag`);
  };

  const handleAddBundle = () => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === BUNDLE.id);
      if (existing) {
        return prev.map((item) =>
          item.id === BUNDLE.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: BUNDLE.id,
          type: 'bundle',
          title: BUNDLE.title,
          subtitle: BUNDLE.subtitle,
          price: BUNDLE.price,
          quantity: 1,
          theme: 'bundle',
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpgradeToBundle = () => {
    setCart([
      {
        id: BUNDLE.id,
        type: 'bundle',
        title: BUNDLE.title,
        subtitle: BUNDLE.subtitle,
        price: BUNDLE.price,
        quantity: 1,
        theme: 'bundle',
      },
    ]);
    showToast('Switched to The Mimette Bundle');
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => setCart([]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF7F3] text-[#4B1E35]">
      <Header
        cartCount={cartCount}
        onGoHome={handleGoHome}
        onNavigateSection={handleNavigateSection}
        onOpenJournal={handleOpenJournal}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {view.kind === 'product' && activeBook ? (
          <ProductPage
            book={activeBook}
            isSaved={wishlistIds.includes(activeBook.id)}
            onToggleWishlist={handleToggleWishlist}
            onBack={handleGoHome}
            onSelectBook={handleSelectBook}
            onAddBook={handleAddBook}
            onAddBundle={handleAddBundle}
            onOpenFlipbook={(b) => handleOpenFlipbook(b)}
          />
        ) : view.kind === 'journal' ? (
          <JournalPage
            selectedPost={activePost}
            onBackHome={handleGoHome}
            onSelectPost={handleSelectPost}
            onSelectBook={handleSelectBook}
          />
        ) : (
          <HomePage
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onSelectBook={handleSelectBook}
            onAddBook={handleAddBook}
            onAddBundle={handleAddBundle}
            onExploreBooks={() => handleNavigateSection('books')}
            onOpenQuiz={() => setIsQuizOpen(true)}
            onOpenFlipbook={() => handleOpenFlipbook(BOOKS[0])}
            onSelectPost={(postId) => handleSelectPost(postId)}
            onOpenJournal={handleOpenJournal}
          />
        )}
      </main>

      <Footer
        onGoHome={handleGoHome}
        onSelectBook={handleSelectBook}
        onNavigateSection={handleNavigateSection}
        onOpenJournal={handleOpenJournal}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        wishlistIds={wishlistIds}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onUpgradeToBundle={handleUpgradeToBundle}
        onClearCart={handleClearCart}
        onExploreBooks={() => handleNavigateSection('books')}
        onAddBook={handleAddBook}
        onToggleWishlist={handleToggleWishlist}
        onSelectBook={handleSelectBook}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectBook={handleSelectBook}
        onSelectPost={(postId) => handleSelectPost(postId)}
      />

      <BookQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onSelectBook={handleSelectBook}
        onAddBook={handleAddBook}
        onAddBundle={handleAddBundle}
      />

      <FlipbookModal
        isOpen={isFlipbookOpen}
        book={flipbookBook}
        onClose={() => setIsFlipbookOpen(false)}
        onAddBook={handleAddBook}
        onAddBundle={handleAddBundle}
      />

      {toastMessage && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#4B1E35] text-[#FFF7F3] px-5 py-3 rounded-full shadow-mimette-lg flex items-center gap-2.5 text-[14px] font-medium whitespace-nowrap"
        >
          <Check className="w-4 h-4 text-[#E88CA8]" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="ml-1 text-[#F7D9E3] underline underline-offset-2 hover:text-white"
          >
            View bag
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CurrencyProvider>
      <StoreShell />
    </CurrencyProvider>
  );
}
