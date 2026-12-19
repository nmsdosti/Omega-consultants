import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, FileText, ShieldCheck } from 'lucide-react';
import {
  CONTACT_INFO,
  CORE_SERVICES,
  HERO_MEDIA,
  ONSITE_BENEFITS,
  PROGRAM_STEPS,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';
import { ServiceIcon } from './ServiceIcon';

interface AboutPageProps {
  onNavigateServices: (serviceId?: string) => void;
  onNavigateClients: () => void;
  onNavigateContact: () => void;
}

export function AboutPage({
  onNavigateServices,
  onNavigateClients,
  onNavigateContact,
}: AboutPageProps) {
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
              About Omega Consultants
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight leading-[1.06] text-white mb-5">
              Specialists in Vibration Condition Monitoring, Fault Diagnosis &amp; NDT.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Headquartered in Kolhapur, Maharashtra and led by Proprietor{' '}
              {CONTACT_INFO.contactPerson}, Omega Consultants helps industrial plants prevent
              failures and extend critical rotating machinery life.
            </p>
          </motion.div>
        </div>
        <div className="h-1 w-full omega-accent-rule absolute bottom-0 left-0" aria-hidden="true" />
      </section>

      {/* Who We Are */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#0B74A8] mb-2">Our Practice</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#0F293A] mb-6 leading-tight">
                Tracking developing faults from their very earliest stage.
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  Omega Consultants offers comprehensive Condition Monitoring Consultancy
                  Services covering powerhouse rotating equipment, mill turbines, high-speed
                  gearboxes, draft fans, centrifugal baskets, fiberizers, shredders, and boiler
                  pressure parts.
                </p>
                <p>
                  What sets our approach apart is disciplined early tracking: we establish healthy
                  baseline signatures, define clear alarm limits, and evaluate periodic vibration
                  deviations in accordance with VDI, ISO, and BS severity standards.
                </p>
                <p>
                  Combined with in-situ dynamic balancing, optical laser shaft alignment, NDT
                  (UT, MPI, DP), stress relieving, and boiler thickness surveys, plant teams get
                  one accountable partner from diagnosis through rectification.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onNavigateClients}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B74A8] text-white font-display font-semibold text-sm rounded-md hover:bg-[#085E8A] transition-colors cursor-pointer"
                >
                  <span>View Our 34+ Clients</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={CONTACT_INFO.brochurePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-slate-300 text-[#0F293A] font-display font-semibold text-sm rounded-md hover:border-[#0B74A8] hover:text-[#0B74A8] transition-colors"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Company Profile (PDF)</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] rounded-xl overflow-hidden border border-slate-200 bg-[#0F293A]">
                <ResilientImage
                  src="/src/assets/images/service_troubleshooting_1795326764008.jpg"
                  alt="Omega Consultants diagnostic engineer evaluating industrial gearbox waveforms"
                  fallbackTitle="Industrial Field Diagnostics"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8-Step Program */}
      <section className="bg-[#EEF4F8] py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#0B74A8] mb-2">Contract Methodology</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#0F293A]">
              Eight Steps of Our Condition Monitoring Program
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-300/70 bg-white rounded-xl overflow-hidden">
            {PROGRAM_STEPS.map((step) => (
              <div key={step.number} className="p-6 border-r border-b border-slate-200">
                <span className="font-mono text-xs font-semibold text-[#B57B09] block mb-2">
                  {step.number}
                </span>
                <h3 className="font-display font-semibold text-base text-[#0F293A] mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Capabilities & On-Site Benefits */}
      <section className="bg-[#0F293A] text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#E6A825] mb-2">Integrated Capabilities</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white mb-6">
                Predictive diagnostics paired with corrective &amp; NDT engineering.
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CORE_SERVICES.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => onNavigateServices(service.id)}
                    className="text-left p-5 rounded-lg bg-[#091B26] border border-white/10 hover:border-[#E6A825]/60 transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <ServiceIcon
                        serviceId={service.id}
                        className="w-5 h-5 text-[#E6A825] shrink-0"
                      />
                      <span className="font-display font-semibold text-sm text-white group-hover:text-[#E6A825] transition-colors">
                        {service.number}. {service.title}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {service.highlights.join(' · ')}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#091B26] border border-white/12 rounded-xl overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ResilientImage
                  src={HERO_MEDIA.motorImage}
                  alt={HERO_MEDIA.motorAlt}
                  fallbackTitle="On-Site Reliability Advantage"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-2 text-[#E6A825] mb-3">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  <span className="text-xs font-semibold">Benefits of On-Site Service</span>
                </div>
                <ul className="space-y-3 text-sm text-slate-300 mb-7">
                  {ONSITE_BENEFITS.map((b) => (
                    <li key={b.title} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#E6A825] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{b.title}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#E6A825] text-[#0F293A] font-display font-bold text-sm rounded-md hover:bg-[#CF951B] transition-colors cursor-pointer"
                >
                  <span>Schedule a Presentation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
