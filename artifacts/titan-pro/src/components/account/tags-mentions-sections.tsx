import { HashtagItem, MentionItem } from '@workspace/api-client-react';
import { formatCompactNumber } from '@/lib/utils';

export function TopHashtagsSection({ 
  hashtags,
  platformColor
}: { 
  hashtags: HashtagItem[];
  platformColor: string;
}) {
  const maxCount = Math.max(...hashtags.map(h => h.count), 1);

  return (
    <div className="space-y-[16px]">
      <div className="mb-[8px]">
        <span className="block font-label text-[10px] font-normal uppercase tracking-[1.9px] text-[var(--stone)] mb-[4px]">
          SEKSI 06
        </span>
        <h3 className="font-label text-[20px] font-bold text-[var(--ink)] uppercase">
          TEMA KONTEN (HASHTAGS)
        </h3>
      </div>

      <div className="bg-[var(--surface-card)] border border-[var(--hairline-strong)] rounded-[12px] p-[32px]">
        <div className="space-y-[0px]">
          {hashtags.map((item, index) => {
            const pct = (item.count / maxCount) * 100;
            return (
              <div key={item.tag} className="flex items-center gap-[16px] py-[12px] border-b border-[var(--divider-soft)] last:border-0">
                <span className="font-mono text-[12px] text-[var(--stone)] w-[24px]">
                  {(index + 1).toString().padStart(2, '0')}
                </span>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-[8px]">
                    <span className="font-sans text-[15px] font-normal text-[var(--ink)]">
                      {item.tag}
                    </span>
                    <span className="font-label text-[10px] font-normal uppercase bg-[var(--surface-elevated)] rounded-full px-[8px] py-[2px] text-[var(--ink)]">
                      {item.count} POSTS
                    </span>
                  </div>
                  <div className="h-[4px] bg-[rgba(255,255,255,0.06)] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[var(--accent-blue)] rounded-full" 
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function TopMentionsSection({ 
  mentions,
  platformColor
}: { 
  mentions: MentionItem[];
  platformColor: string;
}) {
  const maxCount = Math.max(...mentions.map(m => m.count), 1);

  return (
    <div className="space-y-[16px]">
      <div className="mb-[8px]">
        <span className="block font-label text-[10px] font-normal uppercase tracking-[1.9px] text-[var(--stone)] mb-[4px]">
          SEKSI 07
        </span>
        <h3 className="font-label text-[20px] font-bold text-[var(--ink)] uppercase">
          KOLABORASI (MENTIONS)
        </h3>
      </div>

      <div className="bg-[var(--surface-card)] border border-[var(--hairline-strong)] rounded-[12px] p-[32px]">
        <div className="space-y-[0px]">
          {mentions.map((item, index) => {
            const pct = (item.count / maxCount) * 100;
            return (
              <div key={item.username} className="flex items-center gap-[16px] py-[12px] border-b border-[var(--divider-soft)] last:border-0">
                <span className="font-mono text-[12px] text-[var(--stone)] w-[24px]">
                  {(index + 1).toString().padStart(2, '0')}
                </span>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-[8px]">
                    <span className="font-sans text-[15px] font-normal text-[var(--ink)]">
                      {item.username}
                    </span>
                    <span className="font-label text-[10px] font-normal uppercase bg-[var(--surface-elevated)] rounded-full px-[8px] py-[2px] text-[var(--ink)]">
                      {item.count} POSTS
                    </span>
                  </div>
                  <div className="h-[4px] bg-[rgba(255,255,255,0.06)] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[var(--accent-orange)] rounded-full" 
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
