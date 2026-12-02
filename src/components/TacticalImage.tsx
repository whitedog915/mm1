import { useEffect, useState } from 'react';
import { getCdnImageUrl } from '../data/loreData';

interface TacticalImageProps {
  code?: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  objectPosition?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function TacticalImage({
  code,
  alt,
  aspectClass = 'aspect-video',
  className = '',
  objectPosition = 'object-center',
  fallbackTitle,
  fallbackSubtitle,
}: TacticalImageProps) {
  const url = getCdnImageUrl(code);
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setHasError(false);
    setLoaded(false);
  }, [url]);

  const showFallback = !url || hasError;

  return (
    <div
      className={`relative overflow-hidden bg-[#090F1D] border border-slate-800/90 ${aspectClass} ${className}`}
    >
      {!showFallback ? (
        <>
          {!loaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-slate-900 via-[#0A1324] to-slate-950"
            />
          )}
          <img
            src={url}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover ${objectPosition} transition-opacity duration-200 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A13]/75 via-transparent to-transparent"
          />
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center tactical-grid-bg">
          <svg
            viewBox="0 0 64 64"
            className="mb-3 h-10 w-10 text-cyan-500/50"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <polygon points="32,6 56,20 56,44 32,58 8,44 8,20" />
            <circle cx="32" cy="32" r="10" />
            <line x1="32" y1="6" x2="32" y2="22" />
            <line x1="32" y1="42" x2="32" y2="58" />
            <line x1="8" y1="20" x2="22" y2="27" />
            <line x1="42" y1="37" x2="56" y2="44" />
          </svg>
          <p className="text-sm font-semibold text-slate-200">
            {fallbackTitle || alt}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {fallbackSubtitle || '공식 이미지 미등록 항목 · 설정 기록 기반 표시'}
          </p>
        </div>
      )}
    </div>
  );
}
