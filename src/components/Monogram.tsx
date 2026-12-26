import { PROFILE } from '../data/portfolio';

interface MonogramProps {
  size?: 'sm' | 'lg';
  className?: string;
}

export function Monogram({ size = 'sm', className = '' }: MonogramProps) {
  const isLarge = size === 'lg';

  return (
    <span
      className={`premium-logo shrink-0 select-none ${
        isLarge ? 'h-[72px] w-[72px] rounded-[22px]' : 'h-12 w-12 rounded-[17px]'
      } ${className}`}
      aria-label={`${PROFILE.name} Logo`}
    >
      <span
        className={`relative z-[2] font-black tracking-[-0.08em] drop-shadow-[0_4px_14px_rgba(0,0,0,0.3)] ${
          isLarge ? 'text-[1.75rem]' : 'text-[1.02rem]'
        }`}
      >
        {PROFILE.monogram}
      </span>
      <span
        className={`absolute z-[3] rounded-full bg-brand-gold shadow-[0_0_16px_rgba(212,175,55,0.95)] ${
          isLarge ? 'right-[11px] top-[11px] h-2.5 w-2.5' : 'right-[8px] top-[8px] h-2 w-2'
        }`}
      />
      <span
        className={`pointer-events-none absolute rounded-[inherit] border border-white/15 ${
          isLarge ? 'inset-[7px]' : 'inset-[6px]'
        }`}
      />
    </span>
  );
}
