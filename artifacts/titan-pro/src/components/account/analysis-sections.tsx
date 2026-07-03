import { YearSummary, Insights, BenchmarkItem } from '@workspace/api-client-react';
import { formatNumber } from '@/lib/utils';

export function YearlySummarySection({ summaries, platformColor }: { summaries: YearSummary[], platformColor: string }) {
  if (!summaries || summaries.length === 0) return null;
  return (
    <div className="space-y-[16px]">
      <div className="mb-[8px]">
        <span className="block font-label text-[10px] font-normal uppercase tracking-[1.9px] text-[var(--stone)] mb-[4px]">
          SEKSI 11
        </span>
        <h3 className="font-label text-[20px] font-bold text-[var(--ink)] uppercase">
          RINGKASAN TAHUNAN
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
        {summaries.map((summary) => (
          <div key={summary.year} className="bg-[var(--surface-elevated)] border border-[var(--hairline-strong)] rounded-[12px] p-[24px] relative">
            <h4 className="font-dotmatrix text-[32px] font-normal text-[var(--ink)] mb-[16px]">{summary.year}</h4>
            <div className="space-y-[8px]">
              <div className="flex justify-between items-center">
                <span className="font-label text-[10px] font-normal uppercase tracking-[1.5px] text-[var(--stone)]">TOTAL POSTS</span>
                <span className="font-mono text-[13px] text-[var(--charcoal)]">{formatNumber(summary.totalPosts)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-label text-[10px] font-normal uppercase tracking-[1.5px] text-[var(--stone)]">VIEWS</span>
                <span className="font-mono text-[13px] text-[var(--charcoal)]">{formatNumber(summary.totalViews)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-label text-[10px] font-normal uppercase tracking-[1.5px] text-[var(--stone)]">AVG VIEWS</span>
                <span className="font-mono text-[13px] text-[var(--charcoal)]">{formatNumber(summary.avgViews)}</span>
              </div>
            </div>
            <div className="mt-[24px] pt-[16px] border-t border-[var(--divider-soft)]">
              <span className="font-label text-[10px] font-normal uppercase tracking-[1.5px] text-[var(--stone)] block mb-[8px]">TOP POST</span>
              <p className="font-sans text-[13px] text-[var(--body-text)] italic">"{summary.topPostCaption}"</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function InsightsSection({ insights }: { insights: Insights }) {
  return (
    <div className="space-y-[16px]">
      <div className="mb-[8px]">
        <span className="block font-label text-[10px] font-normal uppercase tracking-[1.9px] text-[var(--stone)] mb-[4px]">
          SEKSI 12
        </span>
        <h3 className="font-label text-[20px] font-bold text-[var(--ink)] uppercase">
          INSIGHTS
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px]">
        <div className="bg-[var(--surface-card)] border-l-[2px] border-[#11ff99] rounded-[12px] p-[20px]">
          <h4 className="font-label text-[10px] font-bold uppercase tracking-[1.5px] text-[#11ff99] mb-[12px]">KEKUATAN</h4>
          <ul className="space-y-[12px]">
            {insights.strengths.map((str, i) => (
              <li key={i} className="font-sans text-[14px] text-[var(--body-text)]">{str}</li>
            ))}
          </ul>
        </div>
        
        <div className="bg-[var(--surface-card)] border-l-[2px] border-[#ff2047] rounded-[12px] p-[20px]">
          <h4 className="font-label text-[10px] font-bold uppercase tracking-[1.5px] text-[#ff2047] mb-[12px]">KELEMAHAN</h4>
          <ul className="space-y-[12px]">
            {insights.weaknesses.map((w, i) => (
              <li key={i} className="font-sans text-[14px] text-[var(--body-text)]">{w}</li>
            ))}
          </ul>
        </div>

        <div className="bg-[var(--surface-card)] border-l-[2px] border-[#3b9eff] rounded-[12px] p-[20px]">
          <h4 className="font-label text-[10px] font-bold uppercase tracking-[1.5px] text-[#3b9eff] mb-[12px]">REKOMENDASI</h4>
          <ul className="space-y-[12px]">
            {insights.recommendations.map((rec, i) => (
              <li key={i} className="font-sans text-[14px] text-[var(--body-text)]">{rec}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function BenchmarksSection({ benchmarks }: { benchmarks: BenchmarkItem[] }) {
  if (!benchmarks || benchmarks.length === 0) return null;
  return (
    <div className="space-y-[16px]">
      <div className="mb-[8px]">
        <span className="block font-label text-[10px] font-normal uppercase tracking-[1.9px] text-[var(--stone)] mb-[4px]">
          SEKSI 13
        </span>
        <h3 className="font-label text-[20px] font-bold text-[var(--ink)] uppercase">
          BENCHMARK
        </h3>
      </div>

      {/* Mobile: stacked cards (avoids cramped horizontal-scroll table on small screens) */}
      <div className="flex flex-col gap-[10px] md:hidden">
        {benchmarks.map((item, i) => {
          let statusClass = '';
          if (item.status === 'Sangat Baik') statusClass = 'bg-[rgba(17,255,153,0.1)] text-[#11ff99]';
          else if (item.status === 'Di Atas Rata-rata') statusClass = 'bg-[rgba(59,158,255,0.1)] text-[#3b9eff]';
          else if (item.status === 'Di Bawah Rata-rata') statusClass = 'bg-[rgba(255,197,61,0.1)] text-[#ffc53d]';
          else statusClass = 'bg-[rgba(255,32,71,0.1)] text-[#ff2047]';

          return (
            <div key={i} className="bg-[var(--surface-card)] border border-[var(--hairline-strong)] rounded-[12px] p-[16px] space-y-[10px]">
              <div className="flex items-center justify-between gap-[10px]">
                <span className="font-sans text-[14px] text-[var(--ink)]">{item.metric}</span>
                <span className={`inline-block font-label text-[10px] font-normal uppercase tracking-[1.5px] px-[8px] py-[2px] rounded-[6px] whitespace-nowrap flex-shrink-0 ${statusClass}`}>
                  {item.status}
                </span>
              </div>
              <div className="font-mono text-[15px] text-[var(--charcoal)]">
                {formatNumber(item.accountValue)} {item.unit}
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop/tablet: table layout */}
      <div className="hidden md:block bg-[var(--surface-card)] border border-[var(--hairline-strong)] rounded-[12px] overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[var(--divider-soft)]">
              <th className="px-[24px] py-[12px] font-label text-[10px] font-normal uppercase tracking-[1.5px] text-[var(--stone)]">METRIK</th>
              <th className="px-[24px] py-[12px] font-label text-[10px] font-normal uppercase tracking-[1.5px] text-[var(--stone)] text-right">NILAI</th>
              <th className="px-[24px] py-[12px] font-label text-[10px] font-normal uppercase tracking-[1.5px] text-[var(--stone)] text-center">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {benchmarks.map((item, i) => {
              let statusClass = '';
              if (item.status === 'Sangat Baik') statusClass = 'bg-[rgba(17,255,153,0.1)] text-[#11ff99]';
              else if (item.status === 'Di Atas Rata-rata') statusClass = 'bg-[rgba(59,158,255,0.1)] text-[#3b9eff]';
              else if (item.status === 'Di Bawah Rata-rata') statusClass = 'bg-[rgba(255,197,61,0.1)] text-[#ffc53d]';
              else statusClass = 'bg-[rgba(255,32,71,0.1)] text-[#ff2047]';

              return (
                <tr key={i} className="border-b border-[rgba(255,255,255,0.04)] last:border-0">
                  <td className="px-[24px] py-[16px] font-sans text-[14px] text-[var(--ink)]">{item.metric}</td>
                  <td className="px-[24px] py-[16px] text-right font-mono text-[13px] text-[var(--charcoal)] whitespace-nowrap">{formatNumber(item.accountValue)} {item.unit}</td>
                  <td className="px-[24px] py-[16px] text-center">
                    <span className={`inline-block font-label text-[10px] font-normal uppercase tracking-[1.5px] px-[8px] py-[2px] rounded-[6px] whitespace-nowrap ${statusClass}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function GrowthPotentialSection({ potentials }: { potentials: string[] }) {
  if (!potentials || potentials.length === 0) return null;
  return (
    <div className="space-y-[16px]">
      <div className="mb-[8px]">
        <span className="block font-label text-[10px] font-normal uppercase tracking-[1.9px] text-[var(--stone)] mb-[4px]">
          SEKSI 14
        </span>
        <h3 className="font-label text-[20px] font-bold text-[var(--ink)] uppercase">
          POTENSI PERTUMBUHAN
        </h3>
      </div>
      <div className="space-y-[24px]">
        {potentials.map((item, idx) => (
          <div key={idx} className="flex gap-[16px] items-start">
            <div className="font-mono text-[13px] font-bold text-[var(--tiktok)] w-[28px] flex-shrink-0 pt-[2px]">
              {String(idx + 1).padStart(2, '0')}
            </div>
            <div className="font-sans text-[15px] text-[var(--body-text)]">
              {item}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
