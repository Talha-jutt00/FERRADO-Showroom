import React from 'react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt = '',
  children,
}) => {
  return (
    <section className="relative bg-[#101010] text-[#F5F3EE] pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden border-b border-[#D8C8AA]/18">
      {image && (
        <>
          <img
            src={image}
            alt={imageAlt}
            width={1600}
            height={900}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/70 to-[#101010]/85"
          />
        </>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_28%,rgba(216,200,170,0.12),transparent_55%)]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1px] w-10 bg-[#A51F25]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D8C8AA]">
              {eyebrow}
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.08] text-[#F5F3EE]">
            {title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#F5F3EE]/80 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
};
