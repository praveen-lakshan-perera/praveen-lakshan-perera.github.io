export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden"
    >
      {/* Top-left royal sapphire silk aurora */}
      <div className="animate-aurora-a absolute -left-[12%] -top-[10%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.16),transparent_68%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(37,99,235,0.24),transparent_68%)] sm:h-[680px] sm:w-[680px]" />

      {/* Top-right champagne gold aura */}
      <div className="animate-aurora-b absolute -right-[10%] top-[6%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.15),transparent_68%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(212,175,55,0.14),transparent_68%)] sm:h-[620px] sm:w-[620px]" />

      {/* Center-bottom subtle violet depth glow */}
      <div className="animate-aurora-a absolute bottom-[-16%] left-[26%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.10),transparent_70%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(99,102,241,0.16),transparent_70%)] sm:h-[680px] sm:w-[680px]" />

      {/* Ultra-fine organic noise film grain (no squares, pure matte luxury depth) */}
      <div
        className="absolute inset-0 opacity-[0.025] mix-blend-overlay dark:opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
