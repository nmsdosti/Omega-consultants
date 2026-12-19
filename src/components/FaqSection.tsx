import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_ITEMS, FaqCategory } from '../data/blogData';

interface FaqSectionProps {
  onAskExpert: () => void;
}

export function FaqSection({ onAskExpert }: FaqSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleFaqs = useMemo(() => {
    if (selectedCategory === 'All') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleCategoryChange = (cat: FaqCategory) => {
    setSelectedCategory(cat);
    const nextList = cat === 'All' ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.category === cat);
    if (nextList.length > 0 && !nextList.some((item) => item.id === openId)) {
      setOpenId(nextList[0].id);
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-20 lg:py-24 border-t border-slate-200 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-sm font-medium text-[#0B74A8] mb-2">Common Questions</p>
            <h2
              id="faq-heading"
              className="font-display font-bold text-3xl sm:text-4xl tracking-tight leading-[1.1] text-[#0F293A] mb-4"
            >
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
              Straightforward details about our monitoring contracts, in-situ balancing, laser
              alignment, NDT services, and plant coverage.
            </p>

            <div role="group" aria-label="Filter FAQ by topic" className="flex flex-wrap gap-1.5 mb-8">
              {FAQ_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#0B74A8] text-white'
                        : 'bg-[#EEF4F8] text-[#0F293A] hover:bg-slate-200/80'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="pt-6 border-t border-slate-200">
              <p className="text-xs text-slate-500 mb-2">Have a specific technical query?</p>
              <button
                type="button"
                onClick={onAskExpert}
                className="inline-flex items-center gap-2 text-sm font-display font-semibold text-[#0B74A8] hover:text-[#085E8A] transition-colors cursor-pointer"
              >
                <span>Speak With Sandiep Ramname</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 border-t border-slate-200">
            {visibleFaqs.map((faq, idx) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              return (
                <div key={faq.id} className="border-b border-slate-200">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? '' : faq.id)}
                      className="w-full py-6 text-left flex items-start justify-between gap-6 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B74A8] rounded"
                    >
                      <div className="space-y-1.5">
                        <span className="text-xs font-medium text-slate-500 block">
                          <span className="font-mono text-[#B57B09] mr-2 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          {faq.category}
                        </span>
                        <span className="font-display font-semibold text-lg text-[#0F293A] group-hover:text-[#0B74A8] transition-colors leading-snug block">
                          {faq.question}
                        </span>
                      </div>

                      <span
                        className={`mt-1 w-8 h-8 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#0B74A8] text-white'
                            : 'bg-[#EEF4F8] text-[#0F293A] group-hover:bg-[#0F293A] group-hover:text-white'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 sm:pr-12 text-sm sm:text-base text-slate-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
