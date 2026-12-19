import {
  Activity,
  Crosshair,
  Fan,
  Flame,
  ScanSearch,
  Settings,
  ShieldCheck,
  Award,
  Wrench,
  Layers,
  Building2,
  CalendarCheck,
} from 'lucide-react';

interface ServiceIconProps {
  serviceId: string;
  className?: string;
}

export function ServiceIcon({ serviceId, className = 'w-6 h-6' }: ServiceIconProps) {
  switch (serviceId) {
    case 'vibration-analysis':
      return <Activity className={className} aria-hidden="true" />;
    case 'in-situ-balancing':
      return <Fan className={className} aria-hidden="true" />;
    case 'laser-alignment':
      return <Crosshair className={className} aria-hidden="true" />;
    case 'gearbox-resonance':
      return <Settings className={className} aria-hidden="true" />;
    case 'ndt-testing':
      return <ScanSearch className={className} aria-hidden="true" />;
    case 'stress-relieving-boiler':
      return <Flame className={className} aria-hidden="true" />;
    default:
      return <Activity className={className} aria-hidden="true" />;
  }
}

export function ReasonIcon({
  reasonId,
  className = 'w-6 h-6',
}: {
  reasonId: string;
  className?: string;
}) {
  switch (reasonId) {
    case 'early-detection':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'global-standards':
      return <Award className={className} aria-hidden="true" />;
    case 'onsite-capability':
      return <Wrench className={className} aria-hidden="true" />;
    case 'single-window-ndt':
      return <Layers className={className} aria-hidden="true" />;
    case 'sugar-power-depth':
      return <Building2 className={className} aria-hidden="true" />;
    case 'flexible-contracts':
      return <CalendarCheck className={className} aria-hidden="true" />;
    default:
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}
