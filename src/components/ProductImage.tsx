/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';

interface ProductImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  compact?: boolean;
  loading?: 'lazy' | 'eager';
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
}

const FALLBACK_TEXT = 'ขออภัย ภาพสินค้าอยู่ระหว่างการปรับปรุง';

function isLoadableImageSrc(url?: string): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  return (
    /^https?:\/\//i.test(trimmed) ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('blob:')
  );
}

export default function ProductImage({
  src,
  alt,
  className = '',
  fallbackClassName = '',
  compact = false,
  loading,
  referrerPolicy = 'no-referrer',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);
  const validSrc = isLoadableImageSrc(src) ? src.trim() : '';

  useEffect(() => {
    setHasError(false);
  }, [validSrc]);

  if (!validSrc || hasError) {
    return (
      <div
        role="img"
        aria-label={FALLBACK_TEXT}
        className={`w-full h-full bg-white flex items-center justify-center text-center select-none ${
          compact ? 'p-1' : 'p-3 border border-gray-100'
        } ${fallbackClassName}`}
      >
        <span
          className={`text-gray-500 font-medium ${
            compact
              ? 'text-[8px] leading-[1.15]'
              : 'text-[11px] sm:text-xs leading-relaxed'
          }`}
        >
          {FALLBACK_TEXT}
        </span>
      </div>
    );
  }

  return (
    <img
      key={validSrc}
      src={validSrc}
      alt={alt}
      referrerPolicy={referrerPolicy}
      loading={loading}
      onError={() => setHasError(true)}
      onLoad={(e) => {
        if (e.currentTarget.naturalWidth === 0) {
          setHasError(true);
        }
      }}
      className={className}
    />
  );
}
