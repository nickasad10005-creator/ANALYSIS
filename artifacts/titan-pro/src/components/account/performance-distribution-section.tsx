import { PerformanceDistribution } from '@workspace/api-client-react';
import { formatNumber } from '@/lib/utils';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export function PerformanceDistributionSection({ 
  data 
}: { 
  data: PerformanceDistribution;
}) {
  const chartData = [
    { name: 'VIRAL', value: data.viral, color: 'var(--accent-green)' },
    { name: 'TINGGI', value: data.high, color: 'var(--accent-blue)' },
    { name: 'BAGUS', value: data.good, color: 'var(--accent-yellow)' },
    { name: 'RATA-RATA', value: data.average, color: 'var(--accent-orange)' },
    { name: 'RENDAH', value: data.low, color: 'var(--accent-red)' },
  ];

  const total = chartData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="space-y-[16px]">
      <div className="mb-[8px]">
        <span className="block font-label text-[10px] font-normal uppercase tracking-[1.9px] text-[var(--stone)] mb-[4px]">
          SEKSI 05
        </span>
        <h3 className="font-label text-[20px] font-bold text-[var(--ink)] uppercase">
          DISTRIBUSI PERFORMA
        </h3>
      </div>

      <div className="bg-[var(--surface-card)] border border-[var(--hairline-strong)] rounded-[12px] p-[32px]">
        <div className="flex flex-col md:flex-row gap-[32px] items-center">
          
          {/* Left: Bars */}
          <div className="flex-1 w-full space-y-[16px]">
            {chartData.map((tier) => {
              const pct = total > 0 ? (tier.value / total) * 100 : 0;
              return (
                <div key={tier.name}>
                  <div className="flex justify-between items-end mb-[8px]">
                    <span className="font-label text-[12px] font-normal uppercase tracking-[1.5px] text-[var(--charcoal)]">
                      {tier.name}
                    </span>
                    <span className="font-mono text-[13px] text-[var(--charcoal)]">
                      {formatNumber(tier.value)}
                    </span>
                  </div>
                  <div className="h-[8px] bg-[rgba(255,255,255,0.06)] rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full" 
                      style={{ width: `${pct}%`, backgroundColor: tier.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Donut */}
          <div className="w-[200px] h-[200px] flex-shrink-0 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={72}
                  outerRadius={95}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                  isAnimationActive={false}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

        </div>
      </div>
    </div>
  );
}
