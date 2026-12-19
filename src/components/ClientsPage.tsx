import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Building2, MapPin, Search } from 'lucide-react';
import { VALUABLE_CLIENTS } from '../data/siteData';

interface ClientsPageProps {
  onRequestAudit: () => void;
}

export function ClientsPage({ onRequestAudit }: ClientsPageProps) {
  const [selectedState, setSelectedState] = useState<'All' | 'Maharashtra' | 'Karnataka'>('All');
  const [query, setQuery] = useState('');

  const mhCount = useMemo(
    () => VALUABLE_CLIENTS.filter((c) => c.state === 'Maharashtra').length,
    []
  );
  const kaCount = useMemo(
    () => VALUABLE_CLIENTS.filter((c) => c.state === 'Karnataka').length,
    []
  );

  const filteredClients = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VALUABLE_CLIENTS.filter((client) => {
      const matchState = selectedState === 'All' || client.state === selectedState;
      const matchQuery =
        !q ||
        client.name.toLowerCase().includes(q) ||
        client.location.toLowerCase().includes(q) ||
        client.sector.toLowerCase().includes(q);
      return matchState && matchQuery;
    });
  }, [selectedState, query]);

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
              Omega Consultants is proud to support leading cooperative and private sugar
              factories, co-generation power projects, and agro-industrial plants across{' '}
              {mhCount} sites in Maharashtra and {kaCount} sites in Karnataka.
            </p>
          </motion.div>
        </div>
        <div className="h-1 w-full omega-accent-rule absolute bottom-0 left-0" aria-hidden="true" />
      </section>

      {/* Filter Toolbar */}
      <section className="bg-white border-b border-slate-200 py-5 sticky top-[57px] sm:top-[61px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter clients by state"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F7F9FB] rounded-lg border border-slate-200"
          >
            {(
              [
                { key: 'All', label: `All Plants (${VALUABLE_CLIENTS.length})` },
                { key: 'Maharashtra', label: `Maharashtra (${mhCount})` },
                { key: 'Karnataka', label: `Karnataka (${kaCount})` },
              ] as const
            ).map((tab) => {
              const active = selectedState === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedState(tab.key)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0B74A8] text-white shadow-sm'
                      : 'text-[#0F293A]/80 hover:text-[#0F293A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search plant or city..."
              aria-label="Search valuable customers"
              className="w-full pl-10 pr-4 py-2 text-sm rounded-md border border-slate-300 bg-white text-[#0F293A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B74A8]"
            />
          </div>
        </div>
      </section>

      {/* Client Directory Grid */}
      <section className="bg-[#F7F9FB] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredClients.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
              <p className="font-display font-semibold text-lg text-[#0F293A] mb-2">
                No matching plant found
              </p>
              <p className="text-sm text-slate-600 mb-5">
                Clear the search filter to browse all {VALUABLE_CLIENTS.length} customer plants.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedState('All');
                }}
                className="px-5 py-2.5 bg-[#0B74A8] text-white text-sm font-medium rounded-md hover:bg-[#085E8A] transition-colors cursor-pointer"
              >
                Show All Customers
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200 bg-white rounded-xl overflow-hidden shadow-sm">
              {filteredClients.map((client, idx) => (
                <div
                  key={client.id}
                  className="p-5 sm:p-6 border-r border-b border-slate-200 hover:bg-[#EEF4F8]/60 transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-mono tabular-nums text-[#0B74A8] font-medium">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>
                        {client.state} · {client.sector}
                      </span>
                    </div>
                    <h2 className="font-display font-semibold text-base text-[#0F293A] leading-snug flex items-start gap-2">
                      <Building2
                        className="w-4 h-4 text-[#B57B09] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{client.name}</span>
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500 flex items-center gap-1.5 pl-6">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                    <span>{client.location}</span>
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Call to action strip */}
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
