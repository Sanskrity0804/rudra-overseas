import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  framed?: boolean;
  dark?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  framed = false,
  dark = false,
  className = '',
}) => {
  const isCentered = align === 'center';
  const alignment = isCentered ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow && (
        <div
          className={`flex items-center gap-2.5 mb-3 ${
            isCentered ? 'justify-center' : 'justify-start'
          }`}
        >
          <span
            aria-hidden="true"
            className={`w-6 h-[1.5px] ${dark ? 'bg-[#B3965E]' : 'bg-[#6E0D0D]'}`}
          />
          <p
            className={`text-xs font-semibold tracking-[0.2em] uppercase ${
              dark ? 'text-[#F6DFB0]' : 'text-[#6E0D0D]'
            }`}
          >
            {eyebrow}
          </p>
          {isCentered && (
            <span
              aria-hidden="true"
              className={`w-6 h-[1.5px] ${dark ? 'bg-[#B3965E]' : 'bg-[#6E0D0D]'}`}
            />
          )}
        </div>
      )}

      <h2
        className={`font-serif text-3xl sm:text-4xl md:text-[2.75rem] font-medium tracking-tight leading-[1.1] ${
          dark ? 'text-white' : 'text-[#1C1917]'
        }`}
      >
        {title}
      </h2>

      {framed && (
        <div
          aria-hidden="true"
          className={`mt-4 flex items-center gap-1.5 ${
            isCentered ? 'justify-center' : 'justify-start'
          }`}
        >
          <span className={`w-12 h-[2px] ${dark ? 'bg-[#B3965E]' : 'bg-[#6E0D0D]'}`} />
          <span className={`w-2 h-[2px] ${dark ? 'bg-[#F6DFB0]/50' : 'bg-[#B3965E]'}`} />
        </div>
      )}

      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            dark ? 'text-[#F5EFE6]/90' : 'text-[#2C2825]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

