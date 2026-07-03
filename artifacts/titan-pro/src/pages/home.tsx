import { useListAccounts } from '@workspace/api-client-react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { formatNumber, formatPercent } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } }
};

export default function Home({ filter }: { filter: 'ALL' | 'TIKTOK' | 'INSTAGRAM' }) {
  const { data: accounts, isLoading, isError } = useListAccounts();

  const filteredAccounts = accounts?.filter(acc => {
    if (filter === 'ALL') return true;
    return acc.platform.toUpperCase() === filter;
  }) || [];

  return (
    <div className="min-h-screen pb-20" style={{ backgroundColor: 'var(--canvas)' }}>
      
      {/* HERO — compact, monospace, purple glow */}
      <section className="relative pt-[56px] pb-[56px] px-4 md:px-8 text-center overflow-hidden">
        {/* Purple atmospheric orb */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(120,0,255,0.40) 0%, rgba(82,0,255,0.18) 40%, transparent 70%)'
          }}
        />
        {/* Teal glow at bottom */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[180px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 100% at 50% 100%, rgba(60,255,208,0.10) 0%, transparent 70%)'
          }}
        />

        <div className="relative z-10">
          <p className="font-mono text-[11px] uppercase tracking-[3px] text-[var(--charcoal)] mb-[20px]">
            DASHBOARD ANALITIK · LUMAJANG
          </p>
          <h1
            className="font-dotmatrix font-bold text-[40px] md:text-[64px] leading-[1.05] tracking-[1px] text-[#fcfdff] mb-[4px]"
          >
            ANALYTICS
          </h1>
          <h2
            className="font-dotmatrix font-bold text-[24px] md:text-[36px] leading-[1.15] tracking-[1px]"
            style={{ color: 'var(--tiktok)' }}
          >
            SYAHFALAH MEDIA SOSIAL
          </h2>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="w-full h-px" style={{ backgroundColor: 'var(--divider-soft)' }} />

      {/* ACCOUNT CARDS GRID */}
      <main className="container mx-auto px-4 md:px-8 max-w-[1200px] pt-[40px]">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[20px]">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-[260px] rounded-[20px] animate-pulse" style={{ backgroundColor: 'rgba(255,255,255,0.04)' }} />
            ))}
          </div>
        ) : isError ? (
          <div className="flex justify-center items-center h-64">
            <span className="font-label text-[12px] uppercase tracking-[1.5px]" style={{ color: 'var(--mute)' }}>
              KONEKSI GAGAL
            </span>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[20px]"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {filteredAccounts.map(acc => {
              const isTikTok = acc.platform.toLowerCase() === 'tiktok';
              const platformColor = isTikTok ? 'var(--tiktok)' : 'var(--instagram)';
              const platformBorder = isTikTok ? 'rgba(60,255,208,0.25)' : 'rgba(82,0,255,0.35)';
              const platformBorderHover = isTikTok ? 'rgba(60,255,208,0.55)' : 'rgba(82,0,255,0.65)';
              const platformGlowCard = isTikTok
                ? 'rgba(60,255,208,0.08)'
                : 'rgba(82,0,255,0.12)';
              const badgeText = isTikTok ? '#000000' : '#ffffff';

              return (
                <motion.div key={acc.slug} variants={item}>
                  <Link href={`/account/${acc.slug}`} className="block h-full group">
                    <div
                      className="h-full rounded-[20px] border flex flex-col p-[24px] relative overflow-hidden transition-all duration-200"
                      style={{
                        backgroundColor: 'var(--surface-card)',
                        borderColor: platformBorder,
                        borderTopWidth: '2px',
                        borderTopColor: platformColor,
                        background: `linear-gradient(160deg, ${platformGlowCard} 0%, var(--surface-card) 50%)`,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = platformBorderHover;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = platformBorder;
                      }}
                    >
                      {/* 1. Platform badge + display name */}
                      <div className="mb-[16px]">
                        <span
                          className="inline-block font-label text-[10px] font-semibold uppercase tracking-[1.5px] rounded-full px-[8px] py-[3px] mb-[10px]"
                          style={{ backgroundColor: platformColor, color: badgeText }}
                        >
                          {acc.platform}
                        </span>
                        <h3 className="font-label text-[15px] font-bold text-[#fcfdff] mb-[2px] transition-colors duration-150 group-hover:text-[var(--link-hover)]">
                          {acc.displayName}
                        </h3>
                        <p className="font-mono text-[11px]" style={{ color: 'var(--charcoal)' }}>
                          {acc.username}
                        </p>
                      </div>

                      {/* 2. Metric row */}
                      <div className="grid grid-cols-2 gap-[12px] mb-[16px]">
                        <div>
                          <p className="font-label text-[9px] font-normal uppercase tracking-[1.5px] mb-[4px]" style={{ color: 'var(--mute)' }}>
                            FOLLOWERS
                          </p>
                          <p className="font-ui text-[22px] font-semibold leading-none" style={{ color: 'var(--ink)' }}>
                            {formatNumber(acc.followers)}
                          </p>
                        </div>
                        <div>
                          <p className="font-label text-[9px] font-normal uppercase tracking-[1.5px] mb-[4px]" style={{ color: 'var(--mute)' }}>
                            ENG. RATE
                          </p>
                          <p className="font-ui text-[22px] font-semibold leading-none" style={{ color: platformColor }}>
                            {formatPercent(acc.engagementRate)}
                          </p>
                        </div>
                      </div>

                      {/* 3. Niche tags */}
                      <div className="flex flex-wrap gap-[6px] mb-[20px]">
                        {acc.niche.slice(0, 3).map(n => (
                          <span
                            key={n}
                            className="font-label text-[10px] font-normal uppercase tracking-[1.1px] rounded-[6px] px-[7px] py-[3px]"
                            style={{
                              backgroundColor: 'rgba(255,255,255,0.06)',
                              border: '1px solid var(--hairline-strong)',
                              color: 'var(--charcoal)'
                            }}
                          >
                            {n}
                          </span>
                        ))}
                      </div>

                      {/* 4. Footer */}
                      <div className="mt-auto pt-[14px] flex justify-between items-center" style={{ borderTop: '1px solid var(--divider-soft)' }}>
                        <span className="font-label text-[10px] font-normal uppercase tracking-[1.1px]" style={{ color: 'var(--stone)' }}>
                          {formatNumber(acc.totalPosts)} POSTS
                        </span>
                        <div
                          className="font-ui text-[12px] font-semibold rounded-[8px] h-[30px] px-[12px] flex items-center transition-colors group-hover:opacity-90"
                          style={{ backgroundColor: '#fcfdff', color: '#000000' }}
                        >
                          Lihat Analitik →
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </main>
    </div>
  );
}
