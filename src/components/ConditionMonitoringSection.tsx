import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  AlertTriangle,
  Gauge,
  Info,
  Pause,
  Play,
  ShieldAlert,
  ShieldCheck,
  Thermometer,
} from 'lucide-react';
import {
  EquipmentAlert,
  ILLUSTRATIVE_ALERTS,
  MONITORING_ASSETS,
} from '../data/siteData';

export function ConditionMonitoringSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedAssetId, setSelectedAssetId] = useState(MONITORING_ASSETS[0].id);
  const [isPlaying, setIsPlaying] = useState(!shouldReduceMotion);
  const [waveTick, setWaveTick] = useState(0);
  const [alertFilter, setAlertFilter] = useState<'All' | EquipmentAlert['severity']>('All');

  const activeAsset = useMemo(
    () => MONITORING_ASSETS.find((a) => a.id === selectedAssetId) ?? MONITORING_ASSETS[0],
    [selectedAssetId]
  );

  useEffect(() => {
    if (!isPlaying || shouldReduceMotion) return;
    const id = window.setInterval(() => {
      setWaveTick((prev) => (prev + 1) % 360);
    }, 180);
    return () => window.clearInterval(id);
  }, [isPlaying, shouldReduceMotion]);

  const waveformData = useMemo(() => {
    const phaseShift = waveTick * 0.28;
    const points: { t: string; amplitude: number }[] = [];
    for (let i = 0; i <= 48; i++) {
      const sec = (i * 0.1).toFixed(1);
      const rad = i * 0.42 + phaseShift;
      let val = 0;
      for (const h of activeAsset.waveformHarmonics) {
        val += Math.sin(rad * h.freq) * h.amp;
      }
      points.push({
        t: `${sec}s`,
        amplitude: Number(val.toFixed(2)),
      });
    }
    return points;
  }, [activeAsset, waveTick]);

  const filteredAlerts = useMemo(() => {
    if (alertFilter === 'All') return ILLUSTRATIVE_ALERTS;
    return ILLUSTRATIVE_ALERTS.filter((item) => item.severity === alertFilter);
  }, [alertFilter]);

  const statusTone =
    activeAsset.status === 'Good'
      ? { text: 'text-emerald-400', label: 'Good · ISO Zone A', icon: ShieldCheck }
      : activeAsset.status === 'Warning'
        ? { text: 'text-[#E6A825]', label: 'Warning · Action Planned', icon: AlertTriangle }
        : { text: 'text-red-400', label: 'Alert · Immediate Attention', icon: ShieldAlert };

  const StatusIcon = statusTone.icon;

  return (
    <section
      id="digital-monitoring"
      className="relative bg-[#0F293A] text-white py-20 lg:py-24 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-precision-grid-dark opacity-55 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E6A825] mb-2">
              Interactive Diagnostic Preview
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight leading-[1.1] text-white">
              How spectrum &amp; trend tracking catches developing faults early.
            </h2>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-slate-300 bg-[#091B26] border border-white/10 rounded-lg px-4 py-3 max-w-sm">
            <Info className="w-4 h-4 text-[#E6A825] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Illustrative sample signatures for mill turbines, ID/FD fans, planetary gearboxes,
              and centrifugal baskets.
            </span>
          </div>
        </motion.div>

        {/* Main Diagnostic Console */}
        <div className="rounded-xl bg-[#0C212F] border border-white/12 overflow-hidden shadow-2xl shadow-black/30">
          {/* Asset Tabs & Playback Control */}
          <div className="px-4 sm:px-6 py-4 bg-[#091B26] border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Select sample rotating asset"
              className="flex flex-wrap items-center gap-1.5"
            >
              {MONITORING_ASSETS.map((asset) => {
                const isSelected = asset.id === activeAsset.id;
                return (
                  <button
                    key={asset.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedAssetId(asset.id)}
                    className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-[#0B74A8] text-white font-semibold'
                        : 'bg-[#0F293A] text-slate-300 border border-white/10 hover:text-white'
                    }`}
                  >
                    {asset.name.split(' · ')[0]}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 text-xs">
              <span className="hidden md:inline text-slate-300">
                {activeAsset.name} · {activeAsset.location}
              </span>
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0F293A] border border-white/15 text-slate-200 hover:border-[#E6A825]/60 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#E6A825]" aria-hidden="true" />
                    <span>Pause Waveform</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#E6A825]" aria-hidden="true" />
                    <span>Animate Waveform</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 4-Column KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10 border-b border-white/10 bg-[#0E2636]">
            <div className="p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                <span>Condition Status</span>
                <StatusIcon className={`w-4 h-4 ${statusTone.text}`} aria-hidden="true" />
              </div>
              <p className={`font-display font-bold text-lg sm:text-xl ${statusTone.text}`}>
                {statusTone.label}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Bearing: <span className="text-slate-200">{activeAsset.bearingCondition}</span>
              </p>
            </div>

            <div className="p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                <span>Overall Vibration</span>
                <Activity className="w-4 h-4 text-[#E6A825]" aria-hidden="true" />
              </div>
              <p className="font-mono font-semibold text-xl sm:text-2xl text-white tabular-nums">
                {activeAsset.overallVibration.toFixed(2)}{' '}
                <span className="text-xs font-normal text-slate-400">mm/s RMS</span>
              </p>
              <p className="text-xs text-slate-400 mt-1">VDI / ISO / BS criteria</p>
            </div>

            <div className="p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                <span>Rotational Speed</span>
                <Gauge className="w-4 h-4 text-[#E6A825]" aria-hidden="true" />
              </div>
              <p className="font-mono font-semibold text-xl sm:text-2xl text-white tabular-nums">
                {activeAsset.rpm} <span className="text-xs font-normal text-slate-400">RPM</span>
              </p>
              <p className="text-xs text-slate-400 mt-1">{activeAsset.type}</p>
            </div>

            <div className="p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                <span>Bearing Temp</span>
                <Thermometer className="w-4 h-4 text-[#E6A825]" aria-hidden="true" />
              </div>
              <p className="font-mono font-semibold text-xl sm:text-2xl text-white tabular-nums">
                {activeAsset.bearingTempC}
                <span className="text-xs font-normal text-slate-400"> °C</span>
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Peak: <span className="font-mono text-slate-200">{activeAsset.dominantPeakHz} Hz</span>
              </p>
            </div>
          </div>

          {/* Primary Diagnostic Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10 border-b border-white/10">
            <div className="lg:col-span-7 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display font-semibold text-base sm:text-lg text-white">
                    FFT Frequency Spectrum
                  </h3>
                  <p className="text-xs text-slate-400">Amplitude (mm/s) across 0 – 1000 Hz</p>
                </div>
                <span className="font-mono text-xs text-[#E6A825] tabular-nums">
                  {activeAsset.dominantPeakLabel}
                </span>
              </div>

              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={activeAsset.fftData}
                    margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="omegaFftFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#38A3D1" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#38A3D1" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(255,255,255,0.07)" strokeDasharray="3 3" />
                    <XAxis
                      dataKey="freq"
                      stroke="#94A3B8"
                      fontSize={11}
                      tickFormatter={(v) => `${v}Hz`}
                    />
                    <YAxis stroke="#94A3B8" fontSize={11} domain={[0, 12]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#091B26',
                        borderColor: 'rgba(255,255,255,0.18)',
                        borderRadius: '8px',
                        fontSize: '12px',
                        color: '#fff',
                      }}
                      labelFormatter={(label) => `Frequency: ${label} Hz`}
                      formatter={(val) => [`${Number(val ?? 0).toFixed(2)} mm/s`, 'Amplitude']}
                    />
                    <ReferenceLine
                      x={Math.round(activeAsset.dominantPeakHz / 12.5) * 12.5}
                      stroke="#E6A825"
                      strokeDasharray="4 4"
                    />
                    <Area
                      type="monotone"
                      dataKey="amplitude"
                      stroke="#38A3D1"
                      strokeWidth={2}
                      fill="url(#omegaFftFill)"
                      isAnimationActive={!shouldReduceMotion}
                      animationDuration={450}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <span className="font-semibold text-white">Assessment: </span>
                {activeAsset.faultSummary}
              </p>
            </div>

            <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-display font-semibold text-base sm:text-lg text-white">
                      Time Waveform
                    </h3>
                    <p className="text-xs text-slate-400">
                      Instantaneous velocity amplitude (mm/s)
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-300">
                    {isPlaying ? 'Animating' : 'Paused'}
                  </span>
                </div>

                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={waveformData}
                      margin={{ top: 10, right: 10, left: -18, bottom: 0 }}
                    >
                      <CartesianGrid stroke="rgba(255,255,255,0.07)" strokeDasharray="3 3" />
                      <XAxis dataKey="t" stroke="#94A3B8" fontSize={11} interval={11} />
                      <YAxis stroke="#94A3B8" fontSize={11} domain={[-12, 12]} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#091B26',
                          borderColor: 'rgba(255,255,255,0.18)',
                          borderRadius: '8px',
                          fontSize: '12px',
                          color: '#fff',
                        }}
                        formatter={(val) => [`${Number(val ?? 0).toFixed(2)} mm/s`, 'Amplitude']}
                      />
                      <ReferenceLine y={0} stroke="rgba(255,255,255,0.2)" />
                      <Line
                        type="monotone"
                        dataKey="amplitude"
                        stroke={
                          activeAsset.status === 'Alert'
                            ? '#F87171'
                            : activeAsset.status === 'Warning'
                              ? '#E6A825'
                              : '#10B981'
                        }
                        strokeWidth={2}
                        dot={false}
                        isAnimationActive={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>Window: 4.8 sec</span>
                <span className="font-mono text-slate-200">Triaxial Channel</span>
              </div>
            </div>
          </div>

          {/* Trend & Equipment Alert Table */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="lg:col-span-6 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display font-semibold text-base sm:text-lg text-white">
                    28-Day Multi-Axis Deviation Trend
                  </h3>
                  <p className="text-xs text-slate-400">Overall RMS vs. X, Y &amp; Z axes</p>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-slate-300">
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-0.5 bg-[#38A3D1] inline-block" aria-hidden="true" />
                    Overall
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-0.5 bg-[#E6A825] inline-block" aria-hidden="true" />
                    X
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-0.5 bg-[#10B981] inline-block" aria-hidden="true" />
                    Y
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-0.5 bg-[#A78BFA] inline-block" aria-hidden="true" />
                    Z
                  </span>
                </div>
              </div>

              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={activeAsset.trendData}
                    margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
                  >
                    <CartesianGrid stroke="rgba(255,255,255,0.07)" strokeDasharray="3 3" />
                    <XAxis dataKey="day" stroke="#94A3B8" fontSize={11} />
                    <YAxis stroke="#94A3B8" fontSize={11} domain={[0, 10]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#091B26',
                        borderColor: 'rgba(255,255,255,0.18)',
                        borderRadius: '8px',
                        fontSize: '12px',
                        color: '#fff',
                      }}
                      formatter={(val, name) => [
                        `${Number(val ?? 0).toFixed(2)} mm/s`,
                        String(name ?? '').toUpperCase(),
                      ]}
                    />
                    <Line type="monotone" dataKey="overall" stroke="#38A3D1" strokeWidth={2.2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="x" stroke="#E6A825" strokeWidth={1.6} dot={false} />
                    <Line type="monotone" dataKey="y" stroke="#10B981" strokeWidth={1.6} dot={false} />
                    <Line type="monotone" dataKey="z" stroke="#A78BFA" strokeWidth={1.6} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-6 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="font-display font-semibold text-base sm:text-lg text-white">
                    Sample Equipment Fault Log
                  </h3>
                  <p className="text-xs text-slate-400">Select a row to load its spectrum above</p>
                </div>

                <div
                  role="group"
                  aria-label="Filter sample alerts by severity"
                  className="inline-flex items-center gap-1 p-1 bg-[#091B26] rounded-md border border-white/10"
                >
                  {(['All', 'Alert', 'Warning', 'Nominal'] as const).map((sev) => (
                    <button
                      key={sev}
                      type="button"
                      onClick={() => setAlertFilter(sev)}
                      className={`px-2.5 py-1 text-xs rounded transition-colors cursor-pointer whitespace-nowrap ${
                        alertFilter === sev
                          ? 'bg-white/15 text-white font-semibold'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {sev}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-400 text-xs">
                      <th className="py-2.5 pr-3 font-medium">Asset</th>
                      <th className="py-2.5 pr-3 font-medium">Finding &amp; Recommended Action</th>
                      <th className="py-2.5 pr-3 font-medium text-right">Reading</th>
                      <th className="py-2.5 font-medium text-right">State</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/8">
                    {filteredAlerts.map((alert) => {
                      const matchingId = alert.asset.toLowerCase();
                      const isRowActive = activeAsset.id === matchingId;
                      return (
                        <tr
                          key={alert.id}
                          onClick={() => setSelectedAssetId(matchingId)}
                          className={`cursor-pointer transition-colors ${
                            isRowActive ? 'bg-white/10' : 'hover:bg-white/5'
                          }`}
                        >
                          <td className="py-3 pr-3 font-semibold text-white whitespace-nowrap">
                            {alert.asset}
                          </td>
                          <td className="py-3 pr-3 text-slate-300">
                            <div>{alert.issue}</div>
                            <div className="text-[11px] text-slate-400">{alert.action}</div>
                          </td>
                          <td className="py-3 pr-3 text-right font-mono tabular-nums text-slate-200 whitespace-nowrap">
                            {alert.metric}
                          </td>
                          <td
                            className={`py-3 text-right font-semibold whitespace-nowrap ${
                              alert.severity === 'Alert'
                                ? 'text-red-400'
                                : alert.severity === 'Warning'
                                  ? 'text-[#E6A825]'
                                  : 'text-emerald-400'
                            }`}
                          >
                            {alert.severity}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
