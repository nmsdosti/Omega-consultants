import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  Phone,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CONTACT_INFO, HERO_MEDIA, KEY_METRICS } from '../data/siteData';
import { AnimatedCounter } from './AnimatedCounter';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreServices: () => void;
  onRequestAudit: () => void;
  onViewClients: () => void;
}

type PreviewHealthState = 'Good' | 'Warning' | 'Critical';

const HEALTH_PROFILES: Record<
  PreviewHealthState,
  {
    label: string;
    colorHex: string;
    textColor: string;
    rpm: number;
    rms: string;
    peakLabel: string;
    waveNoise: number;
    summary: string;
  }
> = {
  Good: {
    label: 'Zone A · Good',
    colorHex: '#10B981',
    textColor: 'text-emerald-400',
    rpm: 3000,
    rms: '1.78 mm/s',
    peakLabel: '1X · 50.0 Hz',
    waveNoise: 0.25,
    summary: 'Mill turbine post-alignment baseline',
  },
  Warning: {
    label: 'Zone C · Warning',
    colorHex: '#E6A825',
    textColor: 'text-[#E6A825]',
    rpm: 988,
    rms: '6.18 mm/s',
    peakLabel: '1X · 162.5 Hz',
    waveNoise: 0.72,
    summary: 'ID fan rotor unbalance detected',
  },
  Critical: {
    label: 'Zone D · Alert',
    colorHex: '#EF4444',
    textColor: 'text-red-400',
    rpm: 1480,
    rms: '8.85 mm/s',
    peakLabel: 'GMF · 638 Hz',
    waveNoise: 1.3,
    summary: 'Planetary gear tooth sidebands',
  },
};

export function HeroSection({
  onExploreServices,
  onRequestAudit,
  onViewClients,
}: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [healthState, setHealthState] = useState<PreviewHealthState>('Good');
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setPhase((prev) => (prev + 0.3) % (Math.PI * 20));
    }, 95);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  const profile = HEALTH_PROFILES[healthState];

  const waveformPath = useMemo(() => {
    const width = 280;
    const midY = 24;
    const pts: string[] = [];
    for (let x = 0; x <= width; x += 3) {
      const t = x * 0.13 + phase;
      const primary =
        Math.sin(t) * (healthState === 'Critical' ? 14 : healthState === 'Warning' ? 11 : 7);
      const harmonic = Math.sin(t * 2.6 + 0.8) * (4.5 * profile.waveNoise);
      const impact = Math.cos(t * 5.2) * (2.8 * profile.waveNoise);
      const y = Math.max(3, Math.min(45, midY + primary + harmonic + impact));
      pts.push(`${x === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [phase, healthState, profile.waveNoise]);

  return (
    <section className="relative bg-[#F7F9FB] pt-24 pb-0 lg:pt-28 overflow-hidden border-b border-slate-200">
      {/* Subtle light architectural precision grid */}
      <div
        className="absolute inset-0 bg-precision-grid-light opacity-75 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 right-0 w-[44rem] h-[44rem] bg-[radial-gradient(circle_at_center,rgba(11,116,168,0.08),transparent_65%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 lg:pt-10 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Crisp Editorial Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-sm font-medium text-[#0B74A8] mb-4">
              Kolhapur, Maharashtra · Serving Maharashtra &amp; Karnataka
            </p>

            <h1 className="font-display font-bold tracking-tight leading-[1.06] text-[clamp(2.35rem,4.3vw,3.75rem)] text-[#0F293A] mb-6">
              Precision condition monitoring for{' '}
              <span className="text-[#0B74A8]">critical rotating</span> machinery.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-4">
              Omega Consultants tracks the onset and progression of mechanical faults early—keeping
              sugar mills, powerhouses, turbines, fans, and planetary gearboxes reliable across
              every operating season.
            </p>

            <p className="text-sm text-slate-500 leading-relaxed max-w-xl mb-8">
              Vibration analysis, laser shaft alignment, in-situ dynamic balancing, UT / MPI / DP
              non-destructive testing, stress relieving, and boiler pressure-part thickness checks
              conducted to VDI, ISO, and BS standards.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 mb-9">
              <button
                type="button"
                onClick={onRequestAudit}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#0B74A8] text-white font-display font-semibold text-sm sm:text-base rounded-md hover:bg-[#085E8A] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B74A8] focus-visible:ring-offset-2"
              >
                <span>Schedule Plant Inspection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-[#0F293A] border border-slate-300 font-display font-semibold text-sm sm:text-base rounded-md hover:border-[#0B74A8] hover:text-[#0B74A8] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B74A8]"
              >
                <span>Explore Services</span>
              </button>
            </div>

            {/* Quiet direct contact & standards line */}
            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
              <a
                href={CONTACT_INFO.phonePrimaryHref}
                className="inline-flex items-center gap-2 font-medium text-[#0F293A] hover:text-[#0B74A8] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#0B74A8]" aria-hidden="true" />
                <span className="font-mono tabular-nums">{CONTACT_INFO.phonePrimary}</span>
              </a>
              <span className="text-slate-300 hidden sm:inline" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={onViewClients}
                className="text-[#0F293A] hover:text-[#0B74A8] font-medium transition-colors cursor-pointer"
              >
                Trusted by 34+ Plants in MH &amp; KA
              </button>
            </div>
          </motion.div>

          {/* Right Column: Clean Framed Photo + Compact Interactive Diagnostic Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col gap-4"
          >
            <div className="relative flex-1 min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-[#0F293A] shadow-lg shadow-slate-900/10">
              <ResilientImage
                src={HERO_MEDIA.motorImage}
                alt={HERO_MEDIA.motorAlt}
                loading="eager"
                fetchPriority="high"
                fallbackTitle="Omega Consultants — Condition Monitoring"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0F293A]/85 via-[#0F293A]/15 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-white">
                <div>
                  <p className="font-display font-semibold text-sm sm:text-base">
                    On-Site Rotating Machinery Diagnostics
                  </p>
                  <p className="text-xs text-slate-200/90">
                    Annual &amp; seasonal contracts · VDI, ISO &amp; BS grading
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#E6A825] font-medium">
                  {profile.rpm} RPM
                </span>
              </div>
            </div>

            {/* Interactive Waveform Readout Panel */}
            <div className="rounded-xl bg-[#0F293A] text-white p-4 sm:p-5 border border-[#163A50]">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  {healthState === 'Good' ? (
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  ) : healthState === 'Warning' ? (
                    <AlertTriangle className="w-4 h-4 text-[#E6A825] shrink-0" aria-hidden="true" />
                  ) : (
                    <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" aria-hidden="true" />
                  )}
                  <span className={`text-xs font-semibold ${profile.textColor}`}>
                    {profile.label}
                  </span>
                  <span className="text-xs text-slate-400 hidden sm:inline">
                    · {profile.summary}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="Preview vibration condition state"
                  className="inline-flex items-center gap-1 p-1 bg-[#091B26] rounded-md"
                >
                  {(['Good', 'Warning', 'Critical'] as PreviewHealthState[]).map((key) => {
                    const active = healthState === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setHealthState(key)}
                        className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? key === 'Good'
                              ? 'bg-emerald-600 text-white'
                              : key === 'Warning'
                                ? 'bg-[#E6A825] text-[#0F293A] font-semibold'
                                : 'bg-red-600 text-white'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {key}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1 bg-[#091B26] rounded-md px-3 py-2">
                  <svg
                    viewBox="0 0 280 48"
                    className="w-full h-11"
                    role="img"
                    aria-label={`Simulated vibration waveform for ${profile.label}`}
                  >
                    <line
                      x1="0"
                      y1="24"
                      x2="280"
                      y2="24"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="1"
                    />
                    <path
                      d={waveformPath}
                      fill="none"
                      stroke={profile.colorHex}
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="flex sm:flex-col justify-between gap-2 sm:min-w-[118px] text-xs">
                  <div>
                    <span className="text-slate-400 block">Overall RMS</span>
                    <span className="font-mono font-semibold text-white tabular-nums">
                      {profile.rms}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Peak Signature</span>
                    <span className="font-mono font-medium text-[#E6A825] tabular-nums">
                      {profile.peakLabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width 4-Column Key Metrics Strip */}
      <div className="relative z-10 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-slate-200">
            {KEY_METRICS.map((metric) => (
              <div key={metric.label} className="py-6 px-4 sm:px-6 first:pl-0 lg:first:pl-0">
                <p className="font-display font-bold text-2xl sm:text-3xl text-[#0F293A] tracking-tight mb-1">
                  <AnimatedCounter
                    target={metric.value}
                    suffix={metric.suffix}
                    isStaticText={metric.isStaticText}
                  />
                </p>
                <p className="font-display font-semibold text-sm text-[#0B74A8]">
                  {metric.label}
                </p>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
