import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Link2,
  Search,
} from 'lucide-react';
import { BLOG_ARTICLES, BlogArticle } from '../data/blogData';
import { ResilientImage } from './ResilientImage';

interface BlogPageProps {
  activeArticleSlug?: string | null;
  onSelectArticle: (slug: string | null) => void;
  onRequestService: (serviceTitle: string) => void;
}

const BLOG_CATEGORIES = [
  'All Guides',
  'Vibration Analysis',
  'In-Situ Dynamic Balancing',
  'Laser Shaft Alignment',
  'Gearbox & Resonance',
  'NDT Services',
  'Boiler & Stress Relieving',
];

export function BlogPage({
  activeArticleSlug,
  onSelectArticle,
  onRequestService,
}: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All Guides');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const activeArticle: BlogArticle | null = useMemo(() => {
    if (!activeArticleSlug) return null;
    return BLOG_ARTICLES.find((a) => a.slug === activeArticleSlug) ?? null;
  }, [activeArticleSlug]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === 'All Guides' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    return BLOG_ARTICLES.filter((a) => a.slug !== activeArticle.slug).slice(0, 3);
  }, [activeArticle]);

  const handleCopyLink = (slug: string) => {
    const shareUrl = `${window.location.origin}/blogs/${slug}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopiedSlug(slug);
    window.setTimeout(() => setCopiedSlug(null), 2200);
  };

  if (activeArticle) {
    return (
      <article className="pt-16 sm:pt-20 bg-white">
        <header className="relative bg-[#0F293A] text-white py-16 lg:py-20 overflow-hidden">
          <div className="absolute inset-0 bg-precision-grid-dark opacity-55 pointer-events-none" aria-hidden="true" />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-[#E6A825] transition-colors mb-7 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Technical Guides</span>
            </button>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#E6A825] font-medium mb-4">
              <span>{activeArticle.category}</span>
              <span className="text-white/40" aria-hidden="true">·</span>
              <span className="text-slate-300">{activeArticle.readTime}</span>
              <span className="text-white/40" aria-hidden="true">·</span>
              <time dateTime={activeArticle.publishedIso} className="text-slate-300">
                {activeArticle.publishedDate}
              </time>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.08] text-white mb-6">
              {activeArticle.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-7">
              {activeArticle.excerpt}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10 text-xs text-slate-300">
              <span>By Omega Consultants Technical Team · Kolhapur</span>
              <button
                type="button"
                onClick={() => handleCopyLink(activeArticle.slug)}
                className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#E6A825] transition-colors cursor-pointer"
              >
                {copiedSlug === activeArticle.slug ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-400">Link Copied</span>
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
          <div className="h-1 w-full omega-accent-rule absolute bottom-0 left-0" aria-hidden="true" />
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-[#0F293A] mb-10">
            <ResilientImage
              src={activeArticle.image}
              alt={activeArticle.imageAlt}
              loading="eager"
              fallbackTitle={activeArticle.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-[#EEF4F8] border border-slate-200 rounded-xl p-6 sm:p-8 mb-12">
            <h2 className="font-display font-bold text-lg text-[#0F293A] mb-4">
              Key Takeaways
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-slate-700">
              {activeArticle.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0B74A8] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-10">
            {activeArticle.sections.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0F293A]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((para) => (
                  <p key={para} className="text-base text-slate-700 leading-[1.75]">
                    {para}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-3 pt-2">
                    {sec.bullets.map((item) => {
                      const [lead, ...rest] = item.split(':');
                      return (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0B74A8] shrink-0" aria-hidden="true" />
                          <span>
                            {rest.length > 0 ? (
                              <>
                                <strong className="font-semibold text-[#0F293A]">{lead}:</strong>
                                {rest.join(':')}
                              </>
                            ) : (
                              item
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-xl bg-[#0F293A] text-white p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#E6A825] mb-1.5">On-Site Support</p>
              <h3 className="font-display font-bold text-2xl text-white mb-1.5">
                Enquire About {activeArticle.relatedService}
              </h3>
              <p className="text-sm text-slate-300 max-w-xl">
                Connect with Omega Consultants in Kolhapur for reliable diagnostics and
                corrective service across Maharashtra and Karnataka.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRequestService(activeArticle.relatedService)}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E6A825] text-[#0F293A] font-display font-bold text-sm rounded-md hover:bg-[#CF951B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Request Service</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <section className="bg-[#F7F9FB] border-t border-slate-200 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h2 className="font-display font-bold text-2xl text-[#0F293A]">
                More Technical Guides
              </h2>
              <button
                type="button"
                onClick={() => onSelectArticle(null)}
                className="text-sm font-display font-semibold text-[#0B74A8] hover:text-[#085E8A] cursor-pointer"
              >
                All Guides
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <article
                  key={rel.slug}
                  onClick={() => {
                    onSelectArticle(rel.slug);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col hover:border-[#0B74A8]/45 transition-colors cursor-pointer group"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#0F293A]">
                    <ResilientImage
                      src={rel.image}
                      alt={rel.imageAlt}
                      fallbackTitle={rel.title}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="text-xs text-slate-500 mb-2">
                      <span className="font-medium text-[#0B74A8]">{rel.category}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{rel.readTime}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#0F293A] leading-snug mb-3">
                      {rel.title}
                    </h3>
                    <span className="mt-auto inline-flex items-center gap-1 text-xs font-display font-semibold text-[#0B74A8]">
                      <span>Read Guide</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </article>
    );
  }

  return (
    <div className="pt-16 sm:pt-20">
      <section className="relative bg-[#0F293A] text-white py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-precision-grid-dark opacity-60 pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl"
          >
            <p className="text-sm font-medium text-[#E6A825] mb-3">Technical Knowledge Hub</p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight leading-[1.06] text-white mb-5">
              Insights on Vibration, Balancing &amp; NDT
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Practical field guides tailored for sugar factories, co-generation powerhouses, and
              heavy rotating machinery teams.
            </p>
          </motion.div>
        </div>
        <div className="h-1 w-full omega-accent-rule absolute bottom-0 left-0" aria-hidden="true" />
      </section>

      <section className="bg-white border-b border-slate-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter articles by topic">
            {BLOG_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#0B74A8] text-white'
                      : 'bg-[#EEF4F8] text-[#0F293A] hover:bg-slate-200/80'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides..."
              aria-label="Search technical guides"
              className="w-full pl-10 pr-4 py-2 text-sm rounded-md border border-slate-300 bg-white text-[#0F293A] focus:outline-none focus:ring-2 focus:ring-[#0B74A8]"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FB] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
              <h2 className="font-display font-bold text-xl text-[#0F293A] mb-2">
                No matching guides found
              </h2>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All Guides');
                  setSearchQuery('');
                }}
                className="mt-4 px-5 py-2.5 bg-[#0B74A8] text-white text-sm font-medium rounded-md cursor-pointer"
              >
                Show All Guides
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col hover:border-[#0B74A8]/45 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectArticle(article.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-left flex-1 flex flex-col cursor-pointer"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#0F293A]">
                      <ResilientImage
                        src={article.image}
                        alt={article.imageAlt}
                        fallbackTitle={article.title}
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500 mb-3">
                        <span className="font-medium text-[#0B74A8]">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h2 className="font-display font-bold text-lg text-[#0F293A] leading-snug mb-3">
                        {article.title}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed mb-6">
                        {article.excerpt}
                      </p>
                      <span className="mt-auto pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-display font-semibold text-[#0B74A8]">
                        <span>Read Article</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
