import React from 'react';

export const OFFICIAL_LOGO_PATH =
  '/assets/aistudio/airways-aviation-academy_637de75fef046_f0564dbd.png';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
  logoUrl?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'header', logoUrl }) => {
  const src = logoUrl?.trim() ? logoUrl : OFFICIAL_LOGO_PATH;

  const sizeClass =
    variant === 'header'
      ? 'h-[45px] sm:h-[55px] w-auto'
      : 'h-[44px] sm:h-[52px] w-auto';

  return (
    <div className="inline-flex items-center shrink-0 bg-transparent">
      <img
        src={src}
        alt="Airways Aviation Academy"
        referrerPolicy="no-referrer"
        className={`${sizeClass} object-contain select-none block`}
      />
    </div>
  );
};
