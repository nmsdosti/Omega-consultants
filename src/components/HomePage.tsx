import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  FileText,
  Phone,
} from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blogData';
import {
  CONTACT_INFO,
  CORE_SERVICES,
  INDUSTRIES,
  MACHINES_COVERED,
  ONSITE_BENEFITS,
  PROGRAM_STEPS,
  SIX_REASONS,
  VALUABLE_CLIENTS,
} from '../data/siteData';
import { ConditionMonitoringSection } from './ConditionMonitoringSection';
import { FaqSection } from './FaqSection';
import { HeroSection } from './HeroSection';
import { ResilientImage } from './ResilientImage';
import { ReasonIcon, ServiceIcon } from './ServiceIcon';

interface HomePageProps {
  onNavigateAbout: () => void;
  onNavigateServices: (serviceId?: string) => void;
  onNavigateClients: () => void;
  onNavigateBlogs: (articleSlug?: string) => void;
  onNavigateContact: (prefillService?: string) => void;
}

export function HomePage({
  onNavigateAbout,
  onNavigateServices,
  onNavigateClients,
  onNavigateBlogs,
  onNavigateContact,
}: HomePageProps) {
  const [clientTab, setClientTab] = useState<'Maharashtra' | 'Karnataka'>('Maharashtra');

  const previewClients = useMemo(
    () => VALUABLE_CLIENTS.filter((c) => c.state === clientTab).slice(0, 12),
    [clientTab]
  );

  return (
    <div>
      {/* 1. Luminous Editorial Split Hero + 4-Column Proof Strip */}
      <HeroSection
        onExploreServices={() => onNavigateServices()}
        onRequestAudit={() => onNavigateContact()}
        onViewClients={onNavigateClients}
      />

      {/* 2. Asymmetric Bento Grid of Core Services (Condition Monitoring, Corrective & NDT) */}
      <section id="services-overview" className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4 }}
              className="max-w-2xl"
            >
              <p className="text-sm font-medium text-[#0B74A8] mb-2">
                Core Technical Scope
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight leading-[1.1] text-[#0F293A]">
                Condition monitoring, alignment, balancing &amp; NDT under one roof.
              </h2>
            </motion.div>

            <button
              type="button"
              onClick={() => onNavigateServices()}
              className="inline-flex items-center gap-2 text-sm font-display font-semibold text-[#0B74A8] hover:text-[#085E8A] transition-colors self-start lg:self-end cursor-pointer whitespace-nowrap"
            >
              <span>View Full Service Specifications</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Bento Layout: First 2 marquee services span wider, rest in balanced 2/3 grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {CORE_SERVICES.map((service, index) => {
              const isMarquee = index === 0 || index === 1;
              const colSpan = isMarquee ? 'lg:col-span-6' : 'lg:col-span-3 md:col-span-1';

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.42, delay: (index % 4) * 0.05 }}
                  className={`${colSpan} group bg-[#F7F9FB] rounded-xl border border-slate-200 overflow-hidden flex flex-col hover:border-[#0B74A8]/45 hover:bg-white transition-all duration-200`}
                >
                  <div
                    className={`relative overflow-hidden bg-[#0F293A] ${
                      isMarquee ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0F293A]/60 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-3 left-4 font-mono text-xs font-medium text-white/95">
                      {service.number} · {service.category}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col">
                    <div className="flex items-start gap-3 mb-2.5">
                      <div className="w-9 h-9 rounded-lg bg-[#E8F4FA] text-[#0B74A8] flex items-center justify-center shrink-0 group-hover:bg-[#0B74A8] group-hover:text-white transition-colors">
                        <ServiceIcon serviceId={service.id} className="w-4 h-4" />
                      </div>
                      <h3
                        className={`font-display font-bold text-[#0F293A] leading-snug ${
                          isMarquee ? 'text-xl' : 'text-lg'
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {service.shortDescription}
                    </p>

                    <p className="text-xs text-slate-500 mb-5 leading-relaxed">
                      {service.highlights.join(' · ')}
                    </p>

                    <button
                      type="button"
                      onClick={() => onNavigateServices(service.id)}
                      className="mt-auto pt-3 border-t border-slate-200 inline-flex items-center justify-between text-xs font-display font-semibold text-[#0F293A] group-hover:text-[#0B74A8] transition-colors cursor-pointer"
                    >
                      <span>View Technical Details</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Program Scope (8 Steps) & On-Site Advantages Split */}
      <section className="bg-[#EEF4F8] py-20 lg:py-24 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: 8-Step Annual/Seasonal Program */}
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#0B74A8] mb-2">
                Annual &amp; Seasonal Contracts
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#0F293A] mb-4">
                Scope of Condition Monitoring Program
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8 max-w-2xl">
                Our structured eight-step workflow tracks machine health from baseline setup
                through periodic spectrum comparisons and corrective rectification.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-slate-300/70 bg-white rounded-xl overflow-hidden">
                {PROGRAM_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="p-5 border-r border-b border-slate-200 flex flex-col gap-1.5"
                  >
                    <span className="font-mono text-xs font-semibold text-[#B57B09] tabular-nums">
                      Step {step.number}
                    </span>
                    <h3 className="font-display font-semibold text-base text-[#0F293A]">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Benefits of Laser Alignment & In-Situ Balancing */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#0F293A] text-white rounded-xl p-7 sm:p-8">
                <p className="text-sm font-medium text-[#E6A825] mb-2">
                  On-Site Advantage
                </p>
                <h3 className="font-display font-bold text-2xl text-white mb-6 leading-snug">
                  Why Laser Alignment &amp; In-Situ Balancing Save Days of Downtime
                </h3>

                <ul className="space-y-4">
                  {ONSITE_BENEFITS.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-[#E6A825] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display font-semibold text-sm text-white">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-300 leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigateContact('In-Situ Dynamic Balancing')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E6A825] text-[#0F293A] font-display font-bold text-sm rounded-md hover:bg-[#CF951B] transition-colors cursor-pointer"
                  >
                    <span>Book On-Site Service</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={CONTACT_INFO.brochurePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-[#E6A825] transition-colors"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>Intro Brochure (PDF)</span>
                  </a>
                </div>
              </div>

              {/* Compact Equipment Covered Panel */}
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h3 className="font-display font-semibold text-base text-[#0F293A] mb-3">
                  Critical Machinery Covered
                </h3>
                <ul className="divide-y divide-slate-100 text-sm">
                  {MACHINES_COVERED.map((machine) => (
                    <li key={machine.id} className="py-2.5 first:pt-0 last:pb-0">
                      <span className="font-medium text-[#0F293A] block">{machine.name}</span>
                      <span className="text-xs text-slate-500">{machine.scope}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Digital Condition Monitoring Showcase (Deep Petrol Contrast Band) */}
      <ConditionMonitoringSection />

      {/* 5. Why Choose Omega Consultants */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0B74A8] mb-2">Why Omega Consultants</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#0F293A]">
                Engineered for continuous reliability across industrial plants.
              </h2>
            </div>
            <button
              type="button"
              onClick={onNavigateAbout}
              className="inline-flex items-center gap-2 text-sm font-display font-semibold text-[#0F293A] hover:text-[#0B74A8] transition-colors self-start lg:self-end cursor-pointer whitespace-nowrap"
            >
              <span>About Our Practice</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200">
            {SIX_REASONS.map((reason) => (
              <div
                key={reason.id}
                className="p-7 border-r border-b border-slate-200 hover:bg-[#F7F9FB] transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#E8F4FA] text-[#0B74A8] flex items-center justify-center">
                    <ReasonIcon reasonId={reason.id} className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {reason.number}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-lg text-[#0F293A] mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Valuable Customers Showcase (Maharashtra & Karnataka) */}
      <section className="bg-[#F7F9FB] py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0B74A8] mb-2">Proven Client Trust</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#0F293A]">
                Serving 34+ sugar, co-gen &amp; power plants.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                Trusted by leading cooperative factories, multi-unit sugar groups, and power
                generation stations across Maharashtra and Karnataka.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Filter client showcase by state"
                className="inline-flex p-1 bg-white rounded-lg border border-slate-200"
              >
                {(['Maharashtra', 'Karnataka'] as const).map((st) => {
                  const active = clientTab === st;
                  const count = VALUABLE_CLIENTS.filter((c) => c.state === st).length;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setClientTab(st)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#0B74A8] text-white'
                          : 'text-[#0F293A]/75 hover:text-[#0F293A]'
                      }`}
                    >
                      {st} ({count})
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onNavigateClients}
                className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#0B74A8] hover:text-[#085E8A] whitespace-nowrap cursor-pointer"
              >
                <span>See All 34 Clients</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200 bg-white rounded-xl overflow-hidden">
            {previewClients.map((client) => (
              <div
                key={client.id}
                className="px-5 py-4 border-r border-b border-slate-200 flex items-start gap-3 hover:bg-[#EEF4F8]/50 transition-colors"
              >
                <Building2 className="w-4 h-4 text-[#B57B09] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-display font-semibold text-sm text-[#0F293A]">
                    {client.name}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {client.location} · {client.sector}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Industries Served */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#0B74A8] mb-2">Industries Served</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#0F293A]">
              Specialized support for heavy rotating &amp; steam assets.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRIES.map((industry) => (
              <article
                key={industry.id}
                className="group rounded-xl overflow-hidden border border-slate-200 bg-[#F7F9FB] flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0F293A]">
                  <ResilientImage
                    src={industry.image}
                    alt={industry.imageAlt}
                    fallbackTitle={industry.title}
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0F293A]/85 via-[#0F293A]/20 to-transparent"
                    aria-hidden="true"
                  />
                  <h3 className="absolute bottom-3 left-4 right-4 font-display font-bold text-lg text-white leading-snug">
                    {industry.title}
                  </h3>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <p className="text-xs text-slate-600 leading-relaxed">{industry.description}</p>
                  <p className="text-xs text-slate-500 pt-2 border-t border-slate-200">
                    {industry.criticalAssets}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Technical Guides Preview */}
      <section className="bg-[#EEF4F8] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0B74A8] mb-2">Technical Insights</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#0F293A]">
                Field guides on vibration, balancing &amp; NDT.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateBlogs()}
              className="inline-flex items-center gap-2 text-sm font-display font-semibold text-[#0B74A8] hover:text-[#085E8A] cursor-pointer whitespace-nowrap"
            >
              <span>View All 6 Guides</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_ARTICLES.slice(0, 3).map((article) => (
              <article
                key={article.slug}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col hover:border-[#0B74A8]/40 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onNavigateBlogs(article.slug)}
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
                    <p className="text-xs text-slate-500 mb-2">
                      <span className="font-medium text-[#0B74A8]">{article.category}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </p>
                    <h3 className="font-display font-bold text-lg text-[#0F293A] leading-snug mb-2.5">
                      {article.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {article.excerpt}
                    </p>
                    <span className="mt-auto pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-display font-semibold text-[#0B74A8]">
                      <span>Read Article</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ Section */}
      <FaqSection onAskExpert={() => onNavigateContact()} />

      {/* 10. Final Call to Action */}
      <section className="relative bg-[#0F293A] text-white py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-precision-grid-dark opacity-50 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-medium text-[#E6A825] mb-3">
            Schedule a Presentation or Site Visit
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight leading-[1.08] text-white mb-5">
            Ready to reduce downtime on your critical rotating machinery?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Speak directly with {CONTACT_INFO.contactPerson} in Kolhapur to discuss seasonal
            condition monitoring contracts, balancing, laser alignment, or NDT inspections.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigateContact()}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#E6A825] text-[#0F293A] font-display font-bold text-sm sm:text-base rounded-md hover:bg-[#CF951B] transition-colors cursor-pointer"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={CONTACT_INFO.phonePrimaryHref}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/8 text-white border border-white/25 font-display font-semibold text-sm sm:text-base rounded-md hover:bg-white/15 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E6A825]" aria-hidden="true" />
              <span className="font-mono tabular-nums">{CONTACT_INFO.phonePrimary}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
