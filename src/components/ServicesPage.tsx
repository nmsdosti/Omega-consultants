import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Wrench } from 'lucide-react';
import { CORE_SERVICES } from '../data/siteData';
import { ResilientImage } from './ResilientImage';
import { ServiceIcon } from './ServiceIcon';

interface ServicesPageProps {
  focusServiceId?: string | null;
  onRequestService: (serviceTitle: string) => void;
}

export function ServicesPage({ focusServiceId, onRequestService }: ServicesPageProps) {
  useEffect(() => {
    if (!focusServiceId) return;
    const el = document.getElementById(focusServiceId);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, [focusServiceId]);

  const scrollToService = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="pt-16 sm:pt-20">
      {/* Header Banner */}
      <section className="relative bg-[#0F293A] text-white py-20 lg:py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-precision-grid-dark opacity-60 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl"
          >
            <p className="text-sm font-medium text-[#E6A825] mb-3">
              Condition Monitoring, Corrective &amp; NDT Scope
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight leading-[1.06] text-white mb-5">
              Complete Reliability &amp; Inspection Services
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              From VDI/ISO/BS vibration diagnostics, in-situ balancing, and laser shaft alignment
              to Ultrasonic (UT), Magnetic Particle (MPI), Dye Penetrant (DP), stress relieving,
              and boiler pressure-part thickness surveys.
            </p>
          </motion.div>
        </div>
        <div className="h-1 w-full omega-accent-rule absolute bottom-0 left-0" aria-hidden="true" />
      </section>

      {/* Quick Jump Strip */}
      <div className="sticky top-[57px] sm:top-[61px] z-30 bg-white/96 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            {CORE_SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToService(service.id)}
                className="group px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium text-[#0F293A] bg-[#EEF4F8] hover:bg-[#0B74A8] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <span className="font-mono text-[#B57B09] mr-1.5 group-hover:text-[#FDF6E3] transition-colors">
                  {service.number}.
                </span>
                {service.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Sections */}
      <div className="divide-y divide-slate-200">
        {CORE_SERVICES.map((service, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <section
              key={service.id}
              id={service.id}
              className={`py-20 lg:py-24 scroll-mt-28 ${isEven ? 'bg-white' : 'bg-[#F7F9FB]'}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mb-12">
                  <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="relative h-full min-h-[290px] sm:min-h-[360px] rounded-xl overflow-hidden border border-slate-200 bg-[#0F293A]">
                      <ResilientImage
                        src={service.image}
                        alt={service.imageAlt}
                        fallbackTitle={service.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-4 left-4 font-mono text-xs font-medium text-white bg-[#0F293A]/85 px-3 py-1.5 rounded">
                        {service.number} · {service.category}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 flex flex-col justify-center ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="w-11 h-11 rounded-lg bg-[#E8F4FA] text-[#0B74A8] flex items-center justify-center shrink-0">
                        <ServiceIcon serviceId={service.id} className="w-5 h-5" />
                      </div>
                      <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0F293A] tracking-tight">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-base sm:text-lg font-medium text-[#0F293A]/90 leading-relaxed mb-4">
                      {service.shortDescription}
                    </p>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                      {service.detailedExplanation}
                    </p>

                    <p className="text-xs sm:text-sm text-slate-500 pb-6 mb-6 border-b border-slate-200">
                      <span className="font-semibold text-[#0F293A] mr-2">Focus Areas:</span>
                      {service.highlights.join(' · ')}
                    </p>

                    <div>
                      <button
                        type="button"
                        onClick={() => onRequestService(service.title)}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B74A8] text-white font-display font-semibold text-sm rounded-md hover:bg-[#085E8A] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Enquire for This Service</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* 3-Column Spec Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-3 border border-slate-200 rounded-xl overflow-hidden bg-white">
                  <div className="p-6 border-b md:border-b-0 md:border-r border-slate-200">
                    <div className="flex items-center gap-2 text-[#0F293A] font-display font-semibold text-base mb-4">
                      <Layers className="w-4 h-4 text-[#0B74A8]" aria-hidden="true" />
                      <h3>Equipment Covered</h3>
                    </div>
                    <ul className="space-y-2.5 text-sm text-slate-600">
                      {service.applications.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#0B74A8] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-6 border-b md:border-b-0 md:border-r border-slate-200">
                    <div className="flex items-center gap-2 text-[#0F293A] font-display font-semibold text-base mb-4">
                      <ShieldCheck className="w-4 h-4 text-[#B57B09]" aria-hidden="true" />
                      <h3>Operational Benefits</h3>
                    </div>
                    <ul className="space-y-2.5 text-sm text-slate-600">
                      {service.benefits.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#B57B09] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-[#0F293A] font-display font-semibold text-base mb-4">
                      <Wrench className="w-4 h-4 text-[#0F293A]" aria-hidden="true" />
                      <h3>Technical Scope</h3>
                    </div>
                    <ul className="space-y-2.5 text-sm text-slate-600">
                      {service.technicalCapabilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#0F293A] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <section className="bg-[#0F293A] text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">
              Need an Annual or Seasonal Plant Proposal?
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Combine vibration monitoring, balancing, alignment, and NDT inspections under one
              reliable work order.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRequestService('Annual / Seasonal Condition Monitoring Program')}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E6A825] text-[#0F293A] font-display font-bold text-sm rounded-md hover:bg-[#CF951B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Request Proposal</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
