import { useGetAccountAnalytics, getGetAccountAnalyticsQueryKey } from '@workspace/api-client-react';
import { useParams, Link } from 'wouter';
import { Skeleton } from '@/components/ui/skeleton';
import { motion } from 'framer-motion';

import { ProfileSection } from '@/components/account/profile-section';
import { TopPostsSection } from '@/components/account/top-posts-section';
import { PerformanceDistributionSection } from '@/components/account/performance-distribution-section';
import { TopHashtagsSection, TopMentionsSection } from '@/components/account/tags-mentions-sections';
import { DayPerformanceSection, MonthlyPerformanceSection, DurationAnalysisSection, GrowthChartSection } from '@/components/account/charts-sections';
import { YearlySummarySection, InsightsSection, BenchmarksSection, GrowthPotentialSection } from '@/components/account/analysis-sections';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } }
};

export default function Account() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug || '';

  const { data: analytics, isLoading, isError } = useGetAccountAnalytics(slug, { 
    query: { 
      enabled: !!slug, 
      queryKey: getGetAccountAnalyticsQueryKey(slug) 
    } 
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 md:px-8 py-8 space-y-8">
        <Skeleton className="h-8 w-64 bg-white/5 rounded-[6px]" />
        <Skeleton className="h-[200px] w-full rounded-[20px] bg-white/5" />
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-24 bg-white/5 rounded-[12px]" />)}
        </div>
      </div>
    );
  }

  if (isError || !analytics) {
    return (
      <div className="container mx-auto px-4 md:px-8 py-20 text-center">
        <span className="font-label text-[12px] uppercase tracking-[1.5px] text-[var(--mute)]">
          KONEKSI GAGAL
        </span>
      </div>
    );
  }

  const isTikTok = analytics.account.platform.toLowerCase() === 'tiktok';
  const platformColor = isTikTok ? 'var(--tiktok)' : 'var(--instagram)';
  const platformGlow = isTikTok ? 'var(--glow-tiktok)' : 'var(--glow-insta)';

  return (
    <div className="min-h-screen pb-[128px]">
      {/* BREADCRUMB */}
      <div className="w-full bg-[var(--canvas)] border-b border-[var(--hairline-strong)] py-[16px]">
        <div className="container mx-auto px-4 md:px-8 flex items-center">
          <div className="font-label text-[11px] font-normal uppercase tracking-[1.1px] text-[var(--charcoal)] flex items-center gap-[8px]">
            <Link href="/" className="hover:text-[var(--link-hover)] transition-colors">HOME</Link>
            <span>›</span>
            <span>AKUN</span>
            <span>›</span>
            <span className="text-[var(--ink)]">{analytics.account.displayName}</span>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 md:px-8">
        <motion.div 
          className="space-y-[64px]"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* SECTION 1: Profil (with platform glow) */}
          <motion.section variants={itemVariants} className="relative overflow-hidden">
            <div 
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[90vw] max-w-[800px] h-[500px] pointer-events-none rounded-full blur-[100px]"
              style={{ background: `radial-gradient(circle, ${platformGlow} 0%, transparent 70%)` }}
            />
            <ProfileSection account={analytics.account} profile={analytics.profile} platformColor={platformColor} />
          </motion.section>

          {/* SECTION 15: Grafik Pertumbuhan Akun (with platform glow) */}
          <motion.section variants={itemVariants} className="relative overflow-hidden">
             <div 
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[90vw] max-w-[800px] h-[500px] pointer-events-none rounded-full blur-[100px]"
              style={{ background: `radial-gradient(circle, ${platformGlow} 0%, transparent 70%)` }}
            />
            <GrowthChartSection data={analytics.growthData} platformColor={platformColor} />
          </motion.section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[32px]">
            {/* SECTION 8: Performa per Hari (with yellow glow) */}
            <motion.section variants={itemVariants} className="relative">
              <DayPerformanceSection data={analytics.dayPerformance} platformColor={platformColor} />
            </motion.section>

            {/* SECTION 5: Distribusi Tingkatan Performa (with green glow) */}
            <motion.section variants={itemVariants} className="relative overflow-hidden">
               <div 
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[90vw] max-w-[600px] h-[400px] pointer-events-none rounded-full blur-[80px]"
                style={{ background: `radial-gradient(circle, var(--glow-green) 0%, transparent 70%)` }}
              />
              <PerformanceDistributionSection data={analytics.performanceDistribution} />
            </motion.section>
          </div>

          {/* SECTION 9: Performa Bulanan + Grafik */}
          <motion.section variants={itemVariants} className="relative overflow-hidden">
            <div 
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[90vw] max-w-[600px] h-[400px] pointer-events-none rounded-full blur-[80px]"
                style={{ background: `radial-gradient(circle, var(--glow-yellow) 0%, transparent 70%)` }}
              />
            <MonthlyPerformanceSection data={analytics.monthlyPerformance} platformColor={platformColor} />
          </motion.section>

          {/* SECTION 2/3/4: Top Posts (with orange glow) */}
          <div className="relative overflow-hidden">
            <div 
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[90vw] max-w-[800px] h-[600px] pointer-events-none rounded-full blur-[100px]"
              style={{ background: `radial-gradient(circle, var(--glow-orange) 0%, transparent 70%)` }}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[32px] mb-[32px]">
              <motion.section variants={itemVariants}>
                <TopPostsSection title="5 POST TERATAS (TAYANGAN)" kicker="SEKSI 02" posts={analytics.topByViews} platformColor={platformColor} profileUrl={analytics.account.profileUrl} />
              </motion.section>

              <motion.section variants={itemVariants}>
                <TopPostsSection title="5 POST TERATAS (SUKA)" kicker="SEKSI 03" posts={analytics.topByLikes} platformColor={platformColor} profileUrl={analytics.account.profileUrl} />
              </motion.section>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[32px]">
              <motion.section variants={itemVariants}>
                <TopPostsSection title="5 POST TERATAS (KOMENTAR)" kicker="SEKSI 04" posts={analytics.topByComments} platformColor={platformColor} profileUrl={analytics.account.profileUrl} />
              </motion.section>
              
              {/* SECTION 10: Analisis Durasi Video */}
              {(isTikTok || (analytics.durationAnalysis && analytics.durationAnalysis.length > 0)) && (
                <motion.section variants={itemVariants}>
                  <DurationAnalysisSection data={analytics.durationAnalysis} platformColor={platformColor} />
                </motion.section>
              )}
            </div>
          </div>

          {/* SECTION 6/7: Tema & Kolaborasi (with blue glow) */}
          <div className="relative overflow-hidden">
             <div 
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[90vw] max-w-[800px] h-[500px] pointer-events-none rounded-full blur-[100px]"
              style={{ background: `radial-gradient(circle, var(--glow-blue) 0%, transparent 70%)` }}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[32px]">
              <motion.section variants={itemVariants}>
                <TopHashtagsSection hashtags={analytics.topHashtags} platformColor={platformColor} />
              </motion.section>

              <motion.section variants={itemVariants}>
                <TopMentionsSection mentions={analytics.topMentions} platformColor={platformColor} />
              </motion.section>
            </div>
          </div>

          {/* SECTION 11: Ringkasan Tahunan */}
          <motion.section variants={itemVariants}>
            <YearlySummarySection summaries={analytics.yearlySummaries} platformColor={platformColor} />
          </motion.section>

          {/* SECTION 12: Insight dan Rekomendasi (with red glow) */}
          <motion.section variants={itemVariants} className="relative overflow-hidden">
             <div 
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[90vw] max-w-[800px] h-[500px] pointer-events-none rounded-full blur-[100px]"
              style={{ background: `radial-gradient(circle, var(--glow-red) 0%, transparent 70%)` }}
            />
            <InsightsSection insights={analytics.insights} />
          </motion.section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[32px]">
            {/* SECTION 13: Benchmark Industri */}
            <motion.section variants={itemVariants}>
              <BenchmarksSection benchmarks={analytics.benchmarks} />
            </motion.section>

            {/* SECTION 14: Potensi Pertumbuhan */}
            <motion.section variants={itemVariants}>
              <GrowthPotentialSection potentials={analytics.growthPotential} />
            </motion.section>
          </div>

        </motion.div>
      </main>
    </div>
  );
}
