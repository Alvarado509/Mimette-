import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  BOOKS,
  BlogCategory,
  BlogPost,
} from '../data/catalog';
import { ResilientImage } from './CoverShowcase';
import { useCurrency } from '../context/CurrencyContext';

interface BlogPreviewSectionProps {
  onSelectPost: (postId: string) => void;
  onOpenJournal: () => void;
}

export function BlogPreviewSection({
  onSelectPost,
  onOpenJournal,
}: BlogPreviewSectionProps) {
  const previewPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section
      id="journal"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 scroll-mt-20"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C23B63]">
            The Mimette Journal
          </p>
          <h2 className="font-serif text-[36px] sm:text-[46px] text-[#4B1E35] leading-[1.06] mt-2">
            Kitchen notes &amp; tips.
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenJournal}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 text-[14px] font-medium text-[#4B1E35] border-b border-[#C23B63] pb-1 hover:text-[#C23B63] transition-colors whitespace-nowrap"
        >
          Read all notes
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
        {previewPosts.map((post) => (
          <article
            key={post.id}
            className="group flex flex-col bg-white rounded-[20px] border border-[#F0D7DE] overflow-hidden shadow-mimette transition-all duration-300 hover:-translate-y-1 hover:shadow-mimette-lg"
          >
            <button
              type="button"
              onClick={() => onSelectPost(post.id)}
              className="aspect-[4/3] w-full overflow-hidden bg-[#F7D9E3]/40 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C23B63]"
            >
              <ResilientImage
                src={post.coverImage}
                alt={post.coverAlt}
                fallbackLabel={post.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8A5A6E]">
                  {post.category} <span aria-hidden="true" className="mx-1">·</span> {post.readTime}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectPost(post.id)}
                  className="text-left w-full mt-2 focus-visible:outline-none focus-visible:underline"
                >
                  <h3 className="font-serif text-[21px] sm:text-[22px] text-[#4B1E35] leading-[1.25] group-hover:text-[#C23B63] transition-colors">
                    {post.title}
                  </h3>
                </button>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#8A5A6E]">
                  {post.excerpt}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectPost(post.id)}
                className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#C23B63] hover:text-[#4B1E35] transition-colors self-start"
              >
                Read note
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

interface JournalPageProps {
  selectedPost: BlogPost | null;
  onBackHome: () => void;
  onSelectPost: (postId: string | null) => void;
  onSelectBook: (bookId: string) => void;
}

export function JournalPage({
  selectedPost,
  onBackHome,
  onSelectPost,
  onSelectBook,
}: JournalPageProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | BlogCategory>('All');
  const { formatPrice } = useCurrency();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedPost?.id]);

  if (selectedPost) {
    const relatedBook = BOOKS.find((b) => b.id === selectedPost.relatedBookId) ?? BOOKS[0];
    const otherPosts = BLOG_POSTS.filter((p) => p.id !== selectedPost.id).slice(0, 2);

    return (
      <article className="max-w-3xl mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-20">
        <button
          type="button"
          onClick={() => onSelectPost(null)}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#8A5A6E] hover:text-[#4B1E35] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Journal
        </button>

        <header className="space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C23B63]">
            {selectedPost.category} · {selectedPost.date} · {selectedPost.readTime}
          </p>
          <h1 className="font-serif text-[36px] sm:text-[50px] leading-[1.08] text-[#4B1E35]">
            {selectedPost.title}
          </h1>
          <p className="text-[18px] leading-[1.6] text-[#8A5A6E]">
            {selectedPost.excerpt}
          </p>
        </header>

        <div className="mt-8 rounded-[20px] overflow-hidden border border-[#F0D7DE] shadow-mimette aspect-[4/3] sm:aspect-[16/10] bg-[#F7D9E3]/40">
          <ResilientImage
            src={selectedPost.coverImage}
            alt={selectedPost.coverAlt}
            fallbackLabel={selectedPost.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-10 space-y-6 text-[16px] sm:text-[17px] leading-[1.78] text-[#4B1E35]/90">
          <p>{selectedPost.paragraphs[0]}</p>

          <blockquote className="my-8 py-6 px-6 sm:px-8 rounded-[18px] bg-white border border-[#F0D7DE] font-serif italic text-[22px] sm:text-[24px] leading-[1.4] text-[#4B1E35] text-center shadow-sm">
            &ldquo;{selectedPost.pullQuote}&rdquo;
          </blockquote>

          {selectedPost.paragraphs.slice(1).map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {/* Store call-to-action card linking back to the book */}
        <div className="mt-14 rounded-[20px] bg-white border-2 border-[#C23B63] p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 shadow-mimette">
          <div className="w-28 aspect-[3/4] rounded-[14px] overflow-hidden shrink-0 book-shadow bg-[#F7D9E3]">
            <ResilientImage
              src={relatedBook.coverImage}
              alt={relatedBook.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center sm:text-left flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C23B63]">
              Featured in this note
            </p>
            <h2 className="font-serif text-[26px] text-[#4B1E35] mt-1">
              {relatedBook.title}
            </h2>
            <p className="text-[14px] text-[#8A5A6E] mt-1.5 leading-relaxed">
              {relatedBook.shortTagline} All {relatedBook.recipeCount} illustrated recipes inside the instant PDF.
            </p>
            <button
              type="button"
              onClick={() => onSelectBook(relatedBook.id)}
              className="mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C23B63] text-[#FFF7F3] text-[14px] font-medium shadow-raspberry hover:bg-[#A93055] transition-all"
            >
              Explore {relatedBook.title} · {formatPrice(relatedBook.price)}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* More notes */}
        <section className="mt-16 pt-12 border-t border-[#F0D7DE]">
          <h2 className="font-serif text-[28px] text-[#4B1E35] mb-6">
            More from the journal
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherPosts.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => onSelectPost(post.id)}
                className="group text-left bg-white rounded-[18px] border border-[#F0D7DE] p-4 hover:border-[#C23B63] transition-colors flex gap-4 items-center"
              >
                <div className="w-20 aspect-square rounded-[12px] overflow-hidden shrink-0 bg-[#F7D9E3]/40">
                  <ResilientImage
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#8A5A6E]">
                    {post.readTime}
                  </p>
                  <p className="font-serif text-[18px] text-[#4B1E35] leading-snug mt-1 group-hover:text-[#C23B63] transition-colors line-clamp-2">
                    {post.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </article>
    );
  }

  const filteredPosts =
    activeCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === activeCategory);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 sm:pt-14 pb-20">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 text-[14px] font-medium text-[#8A5A6E] hover:text-[#4B1E35] transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to store
      </button>

      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C23B63]">
          The Mimette Journal
        </p>
        <h1 className="font-serif text-[42px] sm:text-[56px] leading-[1.05] text-[#4B1E35] mt-2">
          Quiet notes for home cooks.
        </h1>
        <p className="mt-4 text-[16px] sm:text-[18px] leading-relaxed text-[#8A5A6E]">
          Pantry organization, visual cooking habits, and stories behind our
          illustrated cookbooks. Every full recipe lives exclusively in our PDF
          editions.
        </p>
      </div>

      {/* Category filter buttons */}
      <div className="mt-8 flex flex-wrap gap-2">
        {(['All', ...BLOG_CATEGORIES] as const).map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-[#4B1E35] text-[#FFF7F3]'
                  : 'bg-white text-[#4B1E35] border border-[#F0D7DE] hover:border-[#C23B63]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="group bg-white rounded-[20px] border border-[#F0D7DE] overflow-hidden shadow-mimette flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-mimette-lg"
          >
            <button
              type="button"
              onClick={() => onSelectPost(post.id)}
              className="aspect-[16/10] w-full overflow-hidden bg-[#F7D9E3]/40 text-left"
            >
              <ResilientImage
                src={post.coverImage}
                alt={post.coverAlt}
                fallbackLabel={post.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8A5A6E]">
                  {post.category} · {post.date} · {post.readTime}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectPost(post.id)}
                  className="text-left w-full mt-2"
                >
                  <h2 className="font-serif text-[25px] text-[#4B1E35] leading-[1.2] group-hover:text-[#C23B63] transition-colors">
                    {post.title}
                  </h2>
                </button>
                <p className="mt-3 text-[15px] leading-relaxed text-[#8A5A6E]">
                  {post.excerpt}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectPost(post.id)}
                className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#C23B63] hover:text-[#4B1E35] transition-colors self-start"
              >
                Read article
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
