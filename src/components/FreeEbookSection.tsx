import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Download } from 'lucide-react';
import { BOOKS, PREVIEW_IMAGES } from '../data/catalog';
import { ResilientImage } from './CoverShowcase';

const SUBSCRIBER_KEY = 'mimette_free_ebook_email';

function loadSavedEmail(): string {
  try {
    return localStorage.getItem(SUBSCRIBER_KEY) ?? '';
  } catch {
    return '';
  }
}

export function FreeEbookSection() {
  const [savedEmail, setSavedEmail] = useState<string>(loadSavedEmail);
  const [email, setEmail] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [downloaded, setDownloaded] = useState<boolean>(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address so we can send your free ebook.');
      return;
    }
    setError('');
    setSavedEmail(trimmed);
    setEmail('');
    try {
      localStorage.setItem(SUBSCRIBER_KEY, trimmed);
    } catch {
      // Ignore storage errors
    }
  };

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2400);
  };

  return (
    <section
      id="free-ebook"
      className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-8 scroll-mt-24"
    >
      <div className="bg-[#F6EAE5]/80 border border-[#F0D7DE] rounded-[24px] p-6 sm:p-10 lg:p-12 shadow-mimette grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Free mini ebook illustrated cover card matching screenshot 103859 */}
        <div className="md:col-span-5">
          <div className="rounded-[20px] bg-[#FFFBF8] border border-[#F0D7DE] p-6 sm:p-7 text-center shadow-sm">
            <p className="font-serif italic text-[15px] text-[#4B1E35]">
              Mimette<span className="text-[#C23B63]">.</span>
            </p>
            <h3 className="font-serif italic text-[30px] sm:text-[34px] leading-[1.06] text-[#C23B63] mt-1.5">
              A Little Taste
              <br />
              of Mimette
            </h3>
            <p className="text-[12px] text-[#8A5A6E] mt-2">
              Mini illustrated edition · Free PDF
            </p>

            {/* 3-image dish collage */}
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <div className="col-span-2 aspect-[16/10] rounded-[12px] overflow-hidden border border-[#F0D7DE] bg-[#F7D9E3]">
                <ResilientImage
                  src={BOOKS[0].coverImage}
                  alt="Illustrated bowl of creamy tomato rigatoni"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-[10px] overflow-hidden border border-[#F0D7DE] bg-[#FBE3D3]">
                <ResilientImage
                  src={BOOKS[2].coverImage}
                  alt="Illustrated raspberry tartlet and madeleines"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-[10px] overflow-hidden border border-[#F0D7DE] bg-[#FFF7F3]">
                <ResilientImage
                  src={PREVIEW_IMAGES.ingredients}
                  alt="Illustrated kitchen ingredients flat-lay"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Email capture form matching screenshot 103917 */}
        <div className="md:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C23B63]">
            A little something from our kitchen
          </p>

          <h2 className="font-serif text-[38px] sm:text-[48px] leading-[1.06] text-[#4B1E35] mt-2.5">
            A little taste, <span className="italic text-[#C23B63]">on us.</span>
          </h2>

          <p className="mt-4 text-[16px] leading-[1.65] text-[#4B1E35]/85 max-w-md">
            Get our free starter ebook, <strong className="font-medium text-[#4B1E35]">A Little Taste of Mimette</strong>, featuring curated highlights and sample spreads from across our cookbook collection.
          </p>

          <p className="mt-3 text-[13.5px] text-[#8A5A6E]">
            Pictured ingredients. Illustrated steps. A PDF to keep.
          </p>

          {savedEmail ? (
            <div className="mt-6 rounded-[18px] bg-white border border-[#F0D7DE] p-5 sm:p-6 space-y-4 shadow-sm">
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-[#F7D9E3] text-[#C23B63] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-5 h-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="font-serif text-[22px] text-[#4B1E35] leading-snug">
                    Your free ebook is ready!
                  </p>
                  <p className="text-[14px] text-[#8A5A6E] mt-1 leading-relaxed">
                    We&apos;ve saved <span className="font-medium text-[#4B1E35]">{savedEmail}</span>{' '}
                    (demo preview: no real email is sent from this storefront).
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C23B63] text-[#FFF7F3] text-[14px] font-medium shadow-raspberry hover:bg-[#A93055] transition-all"
                >
                  {downloaded ? (
                    <>
                      <Check className="w-4 h-4" />
                      PDF Ready
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      Download free PDF
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSavedEmail('');
                    try {
                      localStorage.removeItem(SUBSCRIBER_KEY);
                    } catch {
                      // Ignore storage errors
                    }
                  }}
                  className="text-[13px] text-[#8A5A6E] hover:text-[#4B1E35] underline underline-offset-4"
                >
                  Use another email
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-3 max-w-md" noValidate>
              <div>
                <label
                  htmlFor="free-ebook-email"
                  className="block text-[13.5px] font-medium text-[#4B1E35] mb-2"
                >
                  Email address
                </label>
                <input
                  id="free-ebook-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3.5 rounded-[14px] border border-[#F0D7DE] bg-white text-[15px] text-[#4B1E35] placeholder:text-[#8A5A6E]/60 focus:outline-none focus:ring-2 focus:ring-[#C23B63]/35 focus:border-[#C23B63]"
                />
                {error && (
                  <p className="mt-2 text-[13px] text-[#C23B63]">{error}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-[14px] bg-[#C23B63] text-[#FFF7F3] text-[15.5px] font-medium shadow-raspberry hover:bg-[#A93055] hover:shadow-raspberry-hover transition-all flex items-center justify-center gap-2"
              >
                Send me the free ebook
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <p className="text-[12px] leading-relaxed text-[#8A5A6E] pt-1">
                By signing up, you&apos;ll receive our free starter PDF plus
                occasional Mimette releases and notes. Unsubscribe anytime.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
