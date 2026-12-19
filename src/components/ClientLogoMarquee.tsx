import { ReactNode } from 'react';

interface ClientLogoItem {
  id: string;
  label: string;
  renderLogo: () => ReactNode;
}

const CLIENT_LOGOS_ROW_A: ClientLogoItem[] = [
  {
    id: 'shree-renuka',
    label: 'Shree Renuka Sugars',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <circle cx="20" cy="20" r="18" fill="#0F4C81" />
          <path d="M12 27c2-7 8-14 16-14-1 8-8 14-16 14Z" fill="#E6A825" />
          <path d="M13 26c4-3 9-7 13-11" stroke="#0F4C81" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-extrabold text-[15px] tracking-[0.06em] text-[#0F4C81]">
            RENUKA
          </span>
          <span className="block font-sans text-[10px] font-semibold tracking-[0.22em] text-[#B57B09] mt-1">
            SUGARS LTD
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'dalmia-bharat',
    label: 'Dalmia Bharat Sugar',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="34" height="34" rx="7" fill="#0B5D3B" />
          <path d="M12 28V12h7.5c5.2 0 8.5 3.1 8.5 8s-3.3 8-8.5 8H12Zm4.5-4h2.8c2.6 0 4.2-1.6 4.2-4s-1.6-4-4.2-4h-2.8v8Z" fill="#FFFFFF" />
          <rect x="12" y="29" width="16" height="2" rx="1" fill="#E6A825" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-bold text-[15px] tracking-[0.04em] text-[#0B5D3B]">
            DALMIA
          </span>
          <span className="block font-sans text-[10px] font-semibold tracking-[0.18em] text-[#5B6B76] mt-1">
            BHARAT SUGAR
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'indian-cane-power',
    label: 'Indian Cane Power',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill="#D97706" />
          <path d="M22 9L13 22h6l-1 9 9-13h-6l1-9Z" fill="#FFFFFF" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-extrabold text-[15px] tracking-[0.03em] text-[#9A3412]">
            INDIAN CANE
          </span>
          <span className="block font-sans text-[10px] font-bold tracking-[0.22em] text-[#D97706] mt-1">
            POWER LTD
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'athani-sugars',
    label: 'Athani Sugars',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <path d="M20 3L36 33H28L20 17L12 33H4L20 3Z" fill="#0B74A8" />
          <polygon points="20,23 25,33 15,33" fill="#16A34A" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-extrabold text-[15px] tracking-[0.08em] text-[#0B74A8]">
            ATHANI
          </span>
          <span className="block font-sans text-[10px] font-semibold tracking-[0.22em] text-[#15803D] mt-1">
            SUGARS GROUP
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'sharayu-agro',
    label: 'Sharayu Agro',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <circle cx="20" cy="20" r="18" fill="#14532D" />
          <path d="M20 8c5.5 4.8 8 10.6 8 15.2 0 4.6-3.6 8.3-8 8.3s-8-3.7-8-8.3C12 18.6 14.5 12.8 20 8Z" fill="#84CC16" />
          <path d="M20 13v16" stroke="#14532D" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-bold text-[15px] tracking-[0.07em] text-[#14532D]">
            SHARAYU
          </span>
          <span className="block font-sans text-[10px] font-semibold tracking-[0.24em] text-[#4D7C0F] mt-1">
            AGRO LTD
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'vyankateshwara-power',
    label: 'Vyankateshwara Power',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="34" height="34" rx="17" fill="#7C2D12" />
          <circle cx="20" cy="20" r="10" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
          <path d="M20 6v6M20 28v6M6 20h6M28 20h6" stroke="#FDE68A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="20" cy="20" r="3.5" fill="#F59E0B" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-bold text-[14px] tracking-[0.03em] text-[#7C2D12]">
            VYANKATESHWARA
          </span>
          <span className="block font-sans text-[10px] font-semibold tracking-[0.22em] text-[#B45309] mt-1">
            POWER PROJECT
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'bhimashankar-sugars',
    label: 'Bhimashankar Sugars',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <path d="M6 10l14-6 14 6v12c0 8-6 13-14 15-8-2-14-7-14-15V10Z" fill="#1E3A8A" />
          <path d="M13 24l7-11 7 11H13Z" fill="#E6A825" />
          <rect x="13" y="26" width="14" height="2" rx="1" fill="#FFFFFF" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-bold text-[14px] tracking-[0.04em] text-[#1E3A8A]">
            BHIMASHANKAR
          </span>
          <span className="block font-sans text-[10px] font-semibold tracking-[0.22em] text-[#475569] mt-1">
            SUGARS LTD
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'parag-agro',
    label: 'Parag Agro Foods',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="34" height="34" rx="8" fill="#0E7490" />
          <path d="M14 29V11h7c4 0 6.5 2.4 6.5 5.8S25 22.5 21 22.5h-3V29h-4Zm4-10.2h2.7c1.8 0 2.9-.9 2.9-2.2s-1.1-2.1-2.9-2.1H18v4.3Z" fill="#FFFFFF" />
          <circle cx="28" cy="27" r="3" fill="#FBBF24" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-extrabold text-[15px] tracking-[0.06em] text-[#0E7490]">
            PARAG AGRO
          </span>
          <span className="block font-sans text-[10px] font-semibold tracking-[0.2em] text-[#B45309] mt-1">
            FOODS &amp; ALLIED
          </span>
        </div>
      </div>
    ),
  },
];

const CLIENT_LOGOS_ROW_B: ClientLogoItem[] = [
  {
    id: 'sanjivani-ssk',
    label: 'Sanjivani SSK',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="34" height="34" rx="17" fill="#065F46" />
          <path d="M13 24c0-5 7-11 7-11s7 6 7 11a7 7 0 0 1-14 0Z" fill="#34D399" />
          <circle cx="20" cy="24" r="2.6" fill="#065F46" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-bold text-[15px] tracking-[0.06em] text-[#065F46]">
            SANJIVANI
          </span>
          <span className="block font-sans text-[10px] font-semibold tracking-[0.2em] text-[#5B6B76] mt-1">
            KOPERGAON
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'jawahar-ssk',
    label: 'Jawahar Shetkari SSK',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <polygon points="20,3 37,20 20,37 3,20" fill="#9F1239" />
          <path d="M14 25h12M16 19l4-5 4 5" stroke="#FDE68A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="20" cy="21" r="1.8" fill="#FFFFFF" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-bold text-[15px] tracking-[0.06em] text-[#9F1239]">
            JAWAHAR
          </span>
          <span className="block font-sans text-[10px] font-semibold tracking-[0.2em] text-[#475569] mt-1">
            SHETKARI SSK
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'shahu-ssk',
    label: 'Chhtrapati Shahu SSK',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="34" height="34" rx="7" fill="#4338CA" />
          <path d="M12 27L15 15l5 6 5-6 3 12H12Z" fill="#FBBF24" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-extrabold text-[15px] tracking-[0.06em] text-[#3730A3]">
            SHAHU SSK
          </span>
          <span className="block font-sans text-[10px] font-semibold tracking-[0.24em] text-[#B45309] mt-1">
            KAGAL UNIT
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'sonhira-ssk',
    label: 'Sonhira SSK',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <circle cx="20" cy="20" r="18" fill="#B45309" />
          <circle cx="20" cy="20" r="11" fill="none" stroke="#FEF3C7" strokeWidth="2.2" strokeDasharray="5 3" />
          <circle cx="20" cy="20" r="4.5" fill="#FEF3C7" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-extrabold text-[15px] tracking-[0.07em] text-[#92400E]">
            SONHIRA
          </span>
          <span className="block font-sans text-[10px] font-semibold tracking-[0.22em] text-[#5B6B76] mt-1">
            SA.SA.KA. LTD
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'vighnahar-ssk',
    label: 'Shree Vighnahar SSK',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <path d="M20 3L35 12v16L20 37 5 28V12L20 3Z" fill="#0F766E" />
          <path d="M13 15l7 13 7-13" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-bold text-[15px] tracking-[0.05em] text-[#0F766E]">
            VIGHNAHAR
          </span>
          <span className="block font-sans text-[10px] font-semibold tracking-[0.2em] text-[#475569] mt-1">
            NARAYANGAON
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'sangamnath-sugars',
    label: 'Sangamnath Sugars',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="34" height="34" rx="10" fill="#1D4ED8" />
          <path d="M11 25c3-5 6-5 9 0s6 5 9 0" stroke="#FBBF24" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M11 17c3-5 6-5 9 0s6 5 9 0" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-bold text-[14px] tracking-[0.04em] text-[#1D4ED8]">
            SANGAMNATH
          </span>
          <span className="block font-sans text-[10px] font-semibold tracking-[0.2em] text-[#475569] mt-1">
            SUGARS LTD
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'annapurna-sugars',
    label: 'Annapurna Sugars',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <circle cx="20" cy="20" r="18" fill="#BE123C" />
          <path d="M20 9c3.5 5 8 7.5 8 13.5a8 8 0 0 1-16 0C12 16.5 16.5 14 20 9Z" fill="#FDE047" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-bold text-[15px] tracking-[0.05em] text-[#9F1239]">
            ANNAPURNA
          </span>
          <span className="block font-sans text-[10px] font-semibold tracking-[0.22em] text-[#B45309] mt-1">
            SUGARS LTD
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'bhogavati-ssk',
    label: 'Shree Bhogavati SSK',
    renderLogo: () => (
      <div className="flex items-center gap-3 select-none">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="34" height="34" rx="7" fill="#15803D" />
          <circle cx="20" cy="20" r="9" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M11 20h18M20 11v18" stroke="#FBBF24" strokeWidth="1.8" />
        </svg>
        <div className="leading-none">
          <span className="block font-display font-bold text-[15px] tracking-[0.05em] text-[#15803D]">
            BHOGAVATI
          </span>
          <span className="block font-sans text-[10px] font-semibold tracking-[0.22em] text-[#475569] mt-1">
            SA.SA.KA. LTD
          </span>
        </div>
      </div>
    ),
  },
];

interface MarqueeRowProps {
  items: ClientLogoItem[];
  reverse?: boolean;
  wide?: boolean;
}

function MarqueeRow({ items, reverse = false, wide = false }: MarqueeRowProps) {
  return (
    <div
      className="omega-marquee-viewport py-3"
      role="region"
      aria-label="Scrolling client logos"
    >
      <div
        className={`omega-marquee-track ${reverse ? 'omega-marquee-track-reverse' : ''} ${wide ? 'omega-marquee-track-wide' : ''}`}
      >
        <div className="flex items-center gap-12 sm:gap-16 lg:gap-20 pr-12 sm:pr-16 lg:pr-20 shrink-0">
          {items.map((item) => (
            <div
              key={item.id}
              tabIndex={0}
              aria-label={item.label}
              title={item.label}
              className="omega-client-logo shrink-0 flex items-center justify-center px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B74A8] rounded-md"
            >
              {item.renderLogo()}
            </div>
          ))}
        </div>
        <div
          className="omega-marquee-duplicate flex items-center gap-12 sm:gap-16 lg:gap-20 pr-12 sm:pr-16 lg:pr-20 shrink-0"
          aria-hidden="true"
        >
          {items.map((item) => (
            <div
              key={`${item.id}-dup`}
              className="omega-client-logo shrink-0 flex items-center justify-center px-2 py-1"
            >
              {item.renderLogo()}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface ClientLogoMarqueeProps {
  variant?: 'single' | 'dual';
}

export function ClientLogoMarquee({ variant = 'single' }: ClientLogoMarqueeProps) {
  if (variant === 'dual') {
    return (
      <div className="space-y-5 sm:space-y-7">
        <MarqueeRow items={CLIENT_LOGOS_ROW_A} />
        <MarqueeRow items={CLIENT_LOGOS_ROW_B} reverse />
      </div>
    );
  }

  return <MarqueeRow items={[...CLIENT_LOGOS_ROW_A, ...CLIENT_LOGOS_ROW_B]} wide />;
}
