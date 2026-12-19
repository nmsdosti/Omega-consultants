import { useState } from 'react';
import { Activity } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  loading = 'lazy',
  fetchPriority = 'auto',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#0F293A] via-[#163A50] to-[#0B74A8] text-white p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-lg bg-[#E6A825]/15 border border-[#E6A825]/35 flex items-center justify-center mb-3">
          <Activity className="w-5 h-5 text-[#E6A825]" aria-hidden="true" />
        </div>
        <span className="font-display font-semibold text-sm tracking-wide text-white/95">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
