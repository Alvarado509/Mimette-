import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowRight, BookOpen, FileText } from 'lucide-react';
import { BLOG_POSTS, BOOKS } from '../data/catalog';
import { ResilientImage } from './CoverShowcase';
import { useCurrency } from '../context/CurrencyContext';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBook: (bookId: string) => void;
  onSelectPost: (postId: string) => void;
}

const QUICK_TERMS = ['lemon', 'garlic', 'chocolate', 'salmon', 'pasta', '20 min'];

export function SearchModal({
  isOpen,
  onClose,
  onSelectBook,
  onSelectPost,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { formatPrice } = useCurrency();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const normalized = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!normalized) {
      return { books: BOOKS, recipes: [], posts: [] };
    }

    const matchingBooks = BOOKS.filter(
      (b) =>
        b.title.toLowerCase().includes(normalized) ||
        b.shortTagline.toLowerCase().includes(normalized) ||
        b.categories.some((c) => c.toLowerCase().includes(normalized))
    );

    const matchingRecipes = BOOKS.flatMap((book) =>
      book.recipes
        .filter(
          (r) =>
            r.title.toLowerCase().includes(normalized) ||
            r.category.toLowerCase().includes(normalized) ||
            r.time.toLowerCase().includes(normalized)
        )
        .map((recipe) => ({ book, recipe }))
    );

    const matchingPosts = BLOG_POSTS.filter(
      (p) =>
        p.title.toLowerCase().includes(normalized) ||
        p.excerpt.toLowerCase().includes(normalized) ||
        p.category.toLowerCase().includes(normalized)
    );

    return {
      books: matchingBooks,
      recipes: matchingRecipes.slice(0, 10),
      posts: matchingPosts,
    };
  }, [normalized]);

  if (!isOpen) return null;

  const totalMatches =
    results.books.length + results.recipes.length + results.posts.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:pt-20 bg-[#4B1E35]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Search cookbooks, menus, and journal"
    >
      <button
        type="button"
        onClick={onClose}
        className="fixed inset-0"
        aria-label="Close search"
      />

      <div className="relative z-10 w-full max-w-2xl bg-[#FFF7F3] rounded-[22px] border border-[#F0D7DE] shadow-mimette-lg overflow-hidden max-h-[82vh] flex flex-col">
        {/* Search input bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#F0D7DE] bg-white">
          <Search className="w-5 h-5 text-[#C23B63] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a dish, ingredient, time, or journal note..."
            className="flex-1 bg-transparent text-[15px] sm:text-[16px] text-[#4B1E35] placeholder:text-[#8A5A6E]/65 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#8A5A6E] hover:bg-[#F7D9E3]/60 hover:text-[#4B1E35] transition-colors shrink-0"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick suggestions */}
        {!normalized && (
          <div className="px-5 py-3 border-b border-[#F0D7DE]/70 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#8A5A6E] whitespace-nowrap mr-1">
              Try:
            </span>
            {QUICK_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="px-3 py-1 rounded-full bg-white border border-[#F0D7DE] text-[12.5px] text-[#4B1E35] hover:border-[#C23B63] hover:text-[#C23B63] transition-colors whitespace-nowrap"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Results body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {totalMatches === 0 ? (
            <div className="py-10 text-center">
              <p className="font-serif text-[22px] text-[#4B1E35]">
                No matches for &ldquo;{query}&rdquo;
              </p>
              <p className="text-[14px] text-[#8A5A6E] mt-1">
                Try searching for &ldquo;lemon&rdquo;, &ldquo;salmon&rdquo;, &ldquo;cookies&rdquo;, or &ldquo;20 min&rdquo;.
              </p>
            </div>
          ) : (
            <>
              {results.books.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C23B63] mb-3">
                    {normalized ? 'Cookbooks' : 'Browse our 3 cookbooks'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {results.books.map((book) => (
                      <button
                        key={book.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectBook(book.id);
                        }}
                        className="group text-left bg-white rounded-[16px] border border-[#F0D7DE] p-2.5 hover:border-[#C23B63] transition-colors flex sm:flex-col items-center sm:items-stretch gap-3"
                      >
                        <div className="w-14 sm:w-full aspect-[3/4] rounded-[10px] overflow-hidden shrink-0 bg-[#F7D9E3]">
                          <ResilientImage
                            src={book.coverImage}
                            alt={book.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-serif text-[17px] text-[#4B1E35] group-hover:text-[#C23B63] transition-colors truncate">
                            {book.title}
                          </p>
                          <p className="text-[12.5px] text-[#8A5A6E] tabular-nums">
                            {formatPrice(book.price)} · {book.recipeCount} recipes
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.recipes.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C23B63] mb-2">
                    On the menu in our PDFs
                  </p>
                  <div className="divide-y divide-[#F0D7DE] bg-white rounded-[16px] border border-[#F0D7DE] px-4">
                    {results.recipes.map(({ book, recipe }) => (
                      <button
                        key={`${book.id}-${recipe.number}`}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectBook(book.id);
                        }}
                        className="w-full py-3 flex items-center justify-between gap-3 text-left group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <BookOpen className="w-4 h-4 text-[#C23B63] shrink-0" />
                          <div className="min-w-0">
                            <p className="font-serif text-[16px] text-[#4B1E35] group-hover:text-[#C23B63] transition-colors truncate">
                              {recipe.title}
                            </p>
                            <p className="text-[12px] text-[#8A5A6E] tabular-nums">
                              In {book.title} · {recipe.time} · {recipe.servings}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#8A5A6E] group-hover:text-[#C23B63] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.posts.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C23B63] mb-2">
                    From the journal
                  </p>
                  <div className="divide-y divide-[#F0D7DE] bg-white rounded-[16px] border border-[#F0D7DE] px-4">
                    {results.posts.map((post) => (
                      <button
                        key={post.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectPost(post.id);
                        }}
                        className="w-full py-3 flex items-center justify-between gap-3 text-left group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <FileText className="w-4 h-4 text-[#C23B63] shrink-0" />
                          <div className="min-w-0">
                            <p className="font-serif text-[16px] text-[#4B1E35] group-hover:text-[#C23B63] transition-colors truncate">
                              {post.title}
                            </p>
                            <p className="text-[12px] text-[#8A5A6E]">
                              {post.category} · {post.readTime}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#8A5A6E] group-hover:text-[#C23B63] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
