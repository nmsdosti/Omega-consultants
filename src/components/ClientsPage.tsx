import { motion } from 'motion/react';
import { ArrowRight, Factory, MapPin, ShieldCheck } from 'lucide-react';
import { ClientLogoMarquee } from './ClientLogoMarquee';

interface ClientsPageProps {
  onRequestAudit: () => void;
}

const REGIONAL_STATS = [
  {
    value: '34+',
    label: 'Active Plant Sites',
    detail: 'Sugar mills, co-generation plants, power stations & agro-industrial units.',
    icon: Factory,
  },
  {
    value: '21',
    label: 'Maharashtra Units',
    detail: 'Covering Kolhapur, Satara, Pune, Sangli, Solapur, Beed & Ahmednagar belts.',
    icon: MapPin,
  },
  {
    value: '13',
    label: 'Karnataka Units',
    detail: 'Supporting Belagavi, Bagalkot, Vijayapura & Haveri industrial clusters.',
    icon: ShieldCheck,
  },
];

export function ClientsPage({ onRequestAudit }: ClientsPageProps) {
  return (
    <div className="pt-16 sm:pt-20">
      {/* Header Banner */}
      <section className="relative bg-[#0F293A] text-white py-20 lg:py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-precision-grid-dark opacity-65 pointer-events-none"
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
              Maharashtra &amp; Karnataka Track Record
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight leading-[1.06] text-white mb-5">
              Our Valuable Customers
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Omega Consultants is proud to partner with leading cooperative and private sugar
              factories, co-generation power projects, and agro-industrial plants across
              Maharashtra and Karnataka.
            </p>
          </motion.div>
        </div>
        <div className="h-1 w-full omega-accent-rule absolute bottom-0 left-0" aria-hidden="true" />
      </section>

      {/* Regional Presence Metrics */}
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {REGIONAL_STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="py-5 md:py-2 md:px-8 first:md:pl-0 last:md:pr-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-lg bg-[#E8F4FA] text-[#0B74A8] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="font-display font-bold text-3xl text-[#0F293A] tabular-nums">
                      {stat.value}
                    </span>
                  </div>
                  <p className="font-display font-semibold text-base text-[#0F293A]">
                    {stat.label}
                  </p>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {stat.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Continuous Dual-Row Client Logo Marquee */}
      <section className="bg-[#F7F9FB] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
          <p className="text-sm font-medium text-[#0B74A8] mb-2">Industrial Partners</p>
          <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-[#0F293A]">
            Trusted by leading sugar, co-generation &amp; power groups
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 max-w-2xl mx-auto">
            Hover over any emblem to pause and inspect in full color.
          </p>
        </div>

        <div className="bg-white border-y border-slate-200 py-10 sm:py-12">
          <div className="max-w-7xl mx-auto">
            <ClientLogoMarquee variant="dual" />
          </div>
        </div>

        {/* Call to action strip */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mt-14 rounded-xl bg-[#0F293A] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">
                Partner With Omega Consultants for Your Next Season
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
                Request an annual or seasonal condition monitoring proposal tailored to your
                powerhouse, mill turbines, fans, gearboxes, and boiler inspection needs.
              </p>
            </div>
            <button
              type="button"
              onClick={onRequestAudit}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E6A825] text-[#0F293A] font-display font-bold text-sm rounded-md hover:bg-[#CF951B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Request Proposal</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
