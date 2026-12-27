import React from 'react';

export interface KafilVectorLogoProps {
  size?: number;
  width?: number;
  height?: number;
  className?: string;
  variant?: '3d' | 'white' | 'gold' | 'graphite' | 'cyan' | 'sourceImage';
  showBadge?: boolean;
}

export const KAFIL_EMBLEM_PNG = '/assets/aistudio/KAFIL_Emblem_Graphite_2048_4ca72b02.png';
export const KAFIL_EMBLEM_3D = '/assets/aistudio/KAFIL_Emblem_SourceCrop_55ca7a9b.jpg';

// Clean geometric reference path
export const KAFIL_EMBLEM_PATH =
  'M 367 336 L 302 399 L 345 445 L 345 548 L 343 551 L 303 574 L 187 505 L 119 571 L 304 681 L 434 603 L 434 405 Z M 137 297 L 91 317 L 47 339 L 46 362 L 47 363 L 47 541 L 138 450 L 138 298 Z M 560 134 L 470 224 L 470 473 L 456 482 L 456 589 L 560 528 Z M 462 46 L 174 177 L 169 186 L 151 245 L 243 339 L 306 276 L 267 233 L 431 157 Z M 604 40 L 298 323 L 0 638 L 303 358 Z';

export const KafilVectorLogo: React.FC<KafilVectorLogoProps> = ({
  size = 48,
  width,
  height,
  className = '',
  variant = '3d',
  showBadge = false,
}) => {
  const computedWidth = width || size;
  const computedHeight = height || Math.round(size * (655 / 605));

  const badgeWrapper = (content: React.ReactNode) => {
    if (!showBadge) return content;
    return (
      <div
        className="inline-flex items-center justify-center rounded-2xl bg-[#0B192C] border-2 border-[#B45309] shadow-lg p-2"
        style={{ width: computedWidth + 16, height: computedHeight + 16 }}
      >
        {content}
      </div>
    );
  };

  // 1. Graphite monochrome for white / light paper backgrounds (running headers & footers)
  if (variant === 'graphite') {
    return badgeWrapper(
      <img
        src={KAFIL_EMBLEM_PNG}
        alt="KAFIL Emblem"
        width={computedWidth}
        height={computedHeight}
        className={`object-contain inline-block mix-blend-multiply ${className}`}
        loading="eager"
        style={{ width: computedWidth, height: computedHeight }}
      />
    );
  }

  // 2. Direct 2D source image
  if (variant === 'sourceImage') {
    return badgeWrapper(
      <img
        src={KAFIL_EMBLEM_PNG}
        alt="KAFIL Emblem"
        width={computedWidth}
        height={computedHeight}
        className={`object-contain inline-block ${className}`}
        loading="eager"
        style={{ width: computedWidth, height: computedHeight }}
      />
    );
  }

  // 3. Official 3D emblem with true metallic/faceted lighting on dark backgrounds (Default, 3d, gold, white)
  return badgeWrapper(
    <img
      src={KAFIL_EMBLEM_3D}
      alt="KAFIL Emblem"
      width={computedWidth}
      height={computedHeight}
      className={`object-contain inline-block mix-blend-screen drop-shadow-sm ${className}`}
      style={{
        width: computedWidth,
        height: computedHeight,
      }}
      loading="eager"
    />
  );
};
