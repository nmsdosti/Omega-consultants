import { FileText, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO, CORE_SERVICES } from '../data/siteData';
import { NavKey } from './Navbar';

interface FooterProps {
  onNavigate: (target: NavKey) => void;
  onSelectService: (serviceId: string) => void;
}

export function Footer({ onNavigate, onSelectService }: FooterProps) {
  return (
    <footer className="bg-[#0F293A] text-slate-300 border-t border-white/10">
      <div className="h-1 w-full omega-accent-rule" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Omega Consultants Home"
              className="inline-flex items-center bg-white rounded-md px-3.5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6A825] cursor-pointer"
            >
              <picture>
                <source srcSet={CONTACT_INFO.logoSrc} type="image/webp" />
                <img
                  src={CONTACT_INFO.logoFallbackSrc}
                  alt="Omega Consultants"
                  width={168}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-auto object-contain"
                />
              </picture>
            </button>

            <p className="text-sm font-medium text-[#E6A825]">
              {CONTACT_INFO.tagline}
            </p>

            <p className="text-sm text-slate-300/85 leading-relaxed max-w-sm">
              Trusted condition monitoring, fault diagnosis, laser alignment, in-situ dynamic
              balancing, and NDT inspection partner for sugar, co-generation, and power plants
              across Maharashtra and Karnataka.
            </p>

            <a
              href={CONTACT_INFO.brochurePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-white hover:text-[#E6A825] transition-colors border border-white/20 rounded-md px-3.5 py-2 hover:border-[#E6A825]/60"
            >
              <FileText className="w-4 h-4 text-[#E6A825]" aria-hidden="true" />
              <span>View Company Profile (PDF)</span>
            </a>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-sm text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { key: 'home', label: 'Home' },
                  { key: 'about', label: 'About Us' },
                  { key: 'services', label: 'Services' },
                  { key: 'clients', label: 'Valuable Clients' },
                  { key: 'blogs', label: 'Insights & Guides' },
                  { key: 'faq', label: 'FAQ' },
                  { key: 'contact', label: 'Contact' },
                ] as { key: NavKey; label: string }[]
              ).map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.key)}
                    className="text-slate-300/85 hover:text-[#E6A825] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-semibold text-sm text-white mb-4">
              Technical Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CORE_SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="text-slate-300/85 hover:text-[#E6A825] transition-colors text-left cursor-pointer"
                  >
                    {service.number}. {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-semibold text-sm text-white mb-4">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="text-white font-medium">
                {CONTACT_INFO.contactPerson}{' '}
                <span className="text-slate-400 font-normal">· {CONTACT_INFO.contactRole}</span>
              </li>
              <li className="space-y-1">
                <a
                  href={CONTACT_INFO.phonePrimaryHref}
                  className="flex items-center gap-2.5 text-slate-200 hover:text-[#E6A825] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#E6A825] shrink-0" aria-hidden="true" />
                  <span className="font-mono tabular-nums text-xs sm:text-sm">
                    {CONTACT_INFO.phonePrimary}
                  </span>
                </a>
                <a
                  href={CONTACT_INFO.phoneSecondaryHref}
                  className="flex items-center gap-2.5 pl-6 text-slate-300 hover:text-[#E6A825] transition-colors font-mono tabular-nums text-xs sm:text-sm"
                >
                  {CONTACT_INFO.phoneSecondary}
                </a>
                <a
                  href={CONTACT_INFO.landlineHref}
                  className="flex items-center gap-2.5 pl-6 text-slate-400 hover:text-[#E6A825] transition-colors font-mono tabular-nums text-xs"
                >
                  Tel: {CONTACT_INFO.landline}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 text-slate-200 hover:text-[#E6A825] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#E6A825] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.mapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 text-slate-300/85 hover:text-[#E6A825] transition-colors leading-relaxed"
                >
                  <MapPin className="w-4 h-4 text-[#E6A825] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{CONTACT_INFO.fullAddress}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Omega Consultants, Kolhapur. All rights reserved.</p>
          <p>VDI · ISO · BS Vibration Severity Standards</p>
        </div>
      </div>
    </footer>
  );
}
