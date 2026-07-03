import { DayPerformance, MonthlyPerformance, GrowthDataPoint, DurationBucket } from '@workspace/api-client-react';
import { formatNumber, formatCompactNumber } from '@/lib/utils';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
  AreaChart, Area, ComposedChart, Line
} from 'recharts';

const chartDefaults = {
  axisStroke: "rgba(255,255,255,0)",
  tickFill: "var(--mute)",
  gridStroke: "rgba(255,255,255,0.04)",
  fontFamily: "var(--font-label)",
  fontSize: 11
};

export function DayPerformanceSection({ data, platformColor }: { data: DayPerformance[], platformColor: string }) {
  return (
    <div className="space-y-[16px]">
      <div className="mb-[8px]">
        <span className="block font-label text-[10px] font-normal uppercase tracking-[1.9px] text-[var(--stone)] mb-[4px]">
          SEKSI 08
        </span>
        <h3 className="font-label text-[20px] font-bold text-[var(--ink)] uppercase">
          PERFORMA HARIAN
        </h3>
      </div>
      <div className="bg-[var(--surface-card)] border border-[var(--hairline-strong)] rounded-[12px] p-[32px] h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartDefaults.gridStroke} vertical={false} />
            <XAxis 
              dataKey="day" 
              stroke={chartDefaults.axisStroke} 
              tick={{ fill: chartDefaults.tickFill, fontSize: chartDefaults.fontSize, fontFamily: chartDefaults.fontFamily }} 
              tickFormatter={(v) => String(v).toUpperCase()}
              tickLine={false} 
            />
            <YAxis 
              yAxisId="left" 
              stroke={chartDefaults.axisStroke} 
              tick={{ fill: chartDefaults.tickFill, fontSize: chartDefaults.fontSize, fontFamily: chartDefaults.fontFamily }} 
              tickLine={false} 
              tickFormatter={(v) => formatCompactNumber(v)} 
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#101012', border: '1px solid rgba(255,255,255,0.14)', borderRadius: '8px' }}
              itemStyle={{ color: '#fcfdff', fontFamily: 'var(--font-label)', fontSize: '11px', textTransform: 'uppercase' }}
              formatter={(value: number) => formatNumber(value)}
              labelStyle={{ color: 'var(--mute)', marginBottom: '8px', fontFamily: 'var(--font-label)', fontSize: '11px', textTransform: 'uppercase' }}
              cursor={{ fill: 'rgba(255,255,255,0.04)' }}
            />
            <Bar yAxisId="left" dataKey="avgViews" name="TAYANGAN" fill={platformColor} radius={[2, 2, 0, 0]} />
            <Bar yAxisId="left" dataKey="avgLikes" name="SUKA" fill="var(--charcoal)" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function MonthlyPerformanceSection({ data, platformColor }: { data: MonthlyPerformance[], platformColor: string }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="space-y-[16px]">
      <div className="mb-[8px]">
        <span className="block font-label text-[10px] font-normal uppercase tracking-[1.9px] text-[var(--stone)] mb-[4px]">
          SEKSI 09
        </span>
        <h3 className="font-label text-[20px] font-bold text-[var(--ink)] uppercase">
          PERFORMA BULANAN
        </h3>
      </div>
      
      <div className="bg-[var(--surface-card)] border border-[var(--hairline-strong)] rounded-[12px] p-[32px] h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={platformColor} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={platformColor} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={chartDefaults.gridStroke} vertical={false} />
            <XAxis 
              dataKey="label" 
              stroke={chartDefaults.axisStroke} 
              tick={{ fill: chartDefaults.tickFill, fontSize: chartDefaults.fontSize, fontFamily: chartDefaults.fontFamily }} 
              tickFormatter={(v) => String(v).toUpperCase()}
              tickLine={false} 
            />
            <YAxis 
              stroke={chartDefaults.axisStroke} 
              tick={{ fill: chartDefaults.tickFill, fontSize: chartDefaults.fontSize, fontFamily: chartDefaults.fontFamily }} 
              tickLine={false} 
              tickFormatter={(v) => formatCompactNumber(v)} 
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#101012', border: '1px solid rgba(255,255,255,0.14)', borderRadius: '8px' }}
              itemStyle={{ color: '#fcfdff', fontFamily: 'var(--font-label)', fontSize: '11px', textTransform: 'uppercase' }}
              formatter={(value: number) => formatNumber(value)}
              labelStyle={{ color: 'var(--mute)', marginBottom: '8px', fontFamily: 'var(--font-label)', fontSize: '11px', textTransform: 'uppercase' }}
            />
            <Area type="monotone" dataKey="totalViews" name="TOTAL TAYANGAN" stroke={platformColor} strokeWidth={2} fillOpacity={1} fill="url(#colorViews)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function DurationAnalysisSection({ data, platformColor }: { data: DurationBucket[], platformColor: string }) {
  if (!data || data.length === 0) return null;
  const bestRange = [...data].sort((a, b) => b.avgViews - a.avgViews)[0];

  return (
    <div className="space-y-[16px]">
      <div className="mb-[8px]">
        <span className="block font-label text-[10px] font-normal uppercase tracking-[1.9px] text-[var(--stone)] mb-[4px]">
          SEKSI 10
        </span>
        <h3 className="font-label text-[20px] font-bold text-[var(--ink)] uppercase">
          ANALISIS DURASI
        </h3>
      </div>
      <div className="bg-[var(--surface-card)] border border-[var(--hairline-strong)] rounded-[12px] p-[32px]">
        <div className="mb-[24px]">
          <span className="font-label text-[11px] font-normal uppercase tracking-[1.5px] text-[var(--mute)] mr-[8px]">SWEET SPOT:</span>
          <span className="font-label text-[11px] font-bold uppercase tracking-[1.5px] text-[var(--accent-yellow)] px-[8px] py-[2px] bg-[rgba(255,197,61,0.12)] rounded-[4px]">
            {bestRange.range}
          </span>
        </div>
        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartDefaults.gridStroke} horizontal={true} vertical={false} />
              <XAxis 
                type="number" 
                stroke={chartDefaults.axisStroke} 
                tick={{ fill: chartDefaults.tickFill, fontSize: chartDefaults.fontSize, fontFamily: chartDefaults.fontFamily }} 
                tickFormatter={(v) => formatCompactNumber(v)} 
                tickLine={false}
              />
              <YAxis 
                dataKey="range" 
                type="category" 
                stroke={chartDefaults.axisStroke} 
                tick={{ fill: chartDefaults.tickFill, fontSize: chartDefaults.fontSize, fontFamily: chartDefaults.fontFamily }} 
                width={80} 
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#101012', border: '1px solid rgba(255,255,255,0.14)', borderRadius: '8px' }}
                itemStyle={{ color: '#fcfdff', fontFamily: 'var(--font-label)', fontSize: '11px', textTransform: 'uppercase' }}
                formatter={(value: number) => formatNumber(value)}
                cursor={{ fill: 'rgba(255,255,255,0.04)' }}
              />
              <Bar dataKey="avgViews" name="TAYANGAN" fill={platformColor} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export function GrowthChartSection({ data, platformColor }: { data: GrowthDataPoint[], platformColor: string }) {
  if (!data || data.length === 0) return null;
  return (
    <div className="space-y-[16px]">
      <div className="mb-[8px]">
        <span className="block font-label text-[10px] font-normal uppercase tracking-[1.9px] text-[var(--stone)] mb-[4px]">
          SEKSI 15
        </span>
        <h3 className="font-label text-[20px] font-bold text-[var(--ink)] uppercase">
          PERTUMBUHAN
        </h3>
      </div>
      
      <div className="bg-[var(--surface-card)] border border-[var(--hairline-strong)] rounded-[12px] p-[32px] h-[500px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorFollowers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={platformColor} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={platformColor} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={chartDefaults.gridStroke} vertical={false} />
            <XAxis 
              dataKey="month" 
              stroke={chartDefaults.axisStroke} 
              tick={{ fill: chartDefaults.tickFill, fontSize: chartDefaults.fontSize, fontFamily: chartDefaults.fontFamily }} 
              tickFormatter={(v) => String(v).toUpperCase()}
              tickLine={false} 
            />
            <YAxis 
              yAxisId="left" 
              stroke={chartDefaults.axisStroke} 
              tick={{ fill: chartDefaults.tickFill, fontSize: chartDefaults.fontSize, fontFamily: chartDefaults.fontFamily }} 
              tickLine={false} 
              tickFormatter={(v) => formatCompactNumber(v)} 
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#101012', border: '1px solid rgba(255,255,255,0.14)', borderRadius: '8px' }}
              itemStyle={{ color: '#fcfdff', fontFamily: 'var(--font-label)', fontSize: '11px', textTransform: 'uppercase' }}
              formatter={(value: number) => formatNumber(value)}
              labelStyle={{ color: 'var(--mute)', marginBottom: '8px', fontFamily: 'var(--font-label)', fontSize: '11px', textTransform: 'uppercase' }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px', fontFamily: 'var(--font-label)', fontSize: '11px' }} />
            <Bar yAxisId="left" dataKey="posts" name="POSTS" fill="rgba(255,255,255,0.1)" barSize={20} radius={[2, 2, 0, 0]} />
            <Area yAxisId="left" type="monotone" dataKey="followers" name="FOLLOWERS" stroke={platformColor} strokeWidth={2} fill="url(#colorFollowers)" />
            <Line yAxisId="left" type="monotone" dataKey="totalViews" name="VIEWS" stroke="var(--accent-orange)" strokeWidth={2} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
