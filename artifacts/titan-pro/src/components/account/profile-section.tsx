import { AccountInfo, ProfileStats } from '@workspace/api-client-react';
import { formatNumber, formatPercent } from '@/lib/utils';

export function ProfileSection({ 
  account, 
  profile,
  platformColor
}: { 
  account: AccountInfo; 
  profile: ProfileStats;
  platformColor: string;
}) {
  const stats = [
    { label: 'TOTAL VIDEO/POST', value: formatNumber(profile.totalPosts) },
    { label: 'TOTAL TAYANGAN', value: formatNumber(profile.totalViews) },
    { label: 'TOTAL SUKA', value: formatNumber(profile.totalLikes) },
    { label: 'TOTAL KOMENTAR', value: formatNumber(profile.totalComments) },
    { label: 'RATA-RATA TAYANGAN', value: formatNumber(profile.avgViews) },
    { label: 'ENGAGEMENT RATE', value: formatPercent(profile.engagementRate), isEr: true },
  ];

  const badgeText = account.platform.toLowerCase() === 'tiktok' ? '#000000' : '#ffffff';

  return (
    <div className="pt-[96px] pb-[32px] relative z-10">
      <div className="mb-[64px]">
        {/* Platform Badge */}
        <span 
          className="inline-block font-label text-[10px] font-semibold uppercase tracking-[1.5px] rounded-full px-[8px] py-[3px] mb-[16px]"
          style={{ backgroundColor: platformColor, color: badgeText }}
        >
          {account.platform}
        </span>
        
        {/* Account Name */}
        <h1 className="font-dotmatrix text-[44px] sm:text-[56px] md:text-[68px] font-normal leading-[1.05] text-[var(--ink)] mb-[16px] break-words">
          {account.displayName}
        </h1>
        
        {/* Username + Location */}
        <div className="font-mono text-[13px] text-[var(--charcoal)] mb-[16px] flex items-center gap-[8px]">
          <span>{account.username}</span>
          {account.location && (
            <>
              <span>·</span>
              <span>{account.location}</span>
            </>
          )}
        </div>

        {/* Bio */}
        <p className="font-sans text-[16px] font-normal text-[var(--body-text)] max-w-2xl mb-[24px]">
          {account.bio}
        </p>

        {/* Niche Tags */}
        <div className="flex flex-wrap gap-[8px] mb-[16px]">
          {account.niche.map(n => (
            <span 
              key={n} 
              className="font-label text-[11px] font-normal uppercase tracking-[1.1px] bg-[rgba(255,255,255,0.06)] border border-[var(--hairline-strong)] rounded-[6px] px-[8px] py-[3px] text-[var(--charcoal)]"
            >
              {n}
            </span>
          ))}
        </div>

        {/* Micro Meta */}
        <div className="flex items-center gap-[16px] font-label text-[10px] font-normal uppercase tracking-[1.1px] text-[var(--charcoal)] pt-[16px]">
          {account.accountAge && <span>UMUR: {account.accountAge}</span>}
          {account.profileUrl && (
            <a href={account.profileUrl} target="_blank" rel="noreferrer" className="hover:text-[var(--link-hover)] transition-colors">
              LINK EKSTERNAL ↗
            </a>
          )}
        </div>
      </div>

      {/* 6 Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-[16px]">
        {stats.map((stat, i) => (
          <div 
            key={i}
            className="bg-[var(--surface-card)] border border-[var(--hairline-strong)] rounded-[12px] p-[24px]"
          >
            <p className="font-label text-[11px] font-normal uppercase tracking-[1.5px] text-[var(--mute)] mb-[12px]">
              {stat.label}
            </p>
            <p className="font-ui text-[32px] font-medium leading-[1.0]" style={{ color: stat.isEr ? platformColor : 'var(--ink)' }}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
