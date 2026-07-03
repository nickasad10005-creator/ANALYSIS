import { PostItem } from '@workspace/api-client-react';
import { formatNumber, formatPercent } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export function TopPostsSection({ 
  title, 
  kicker,
  posts,
  platformColor,
  profileUrl
}: { 
  title: string; 
  kicker: string;
  posts: PostItem[];
  platformColor: string;
  profileUrl?: string;
}) {
  return (
    <div className="space-y-[16px]">
      <div className="mb-[8px]">
        <span className="block font-label text-[10px] font-normal uppercase tracking-[1.9px] text-[var(--stone)] mb-[4px]">
          {kicker}
        </span>
        <h3 className="font-label text-[20px] font-bold text-[var(--ink)] uppercase">
          {title}
        </h3>
      </div>

      {/* Mobile: stacked cards (avoids cramped horizontal-scroll table on small screens) */}
      <div className="flex flex-col gap-[10px] md:hidden">
        {posts.map((post, index) => {
          let rankColor = 'var(--charcoal)';
          if (post.rank === 1) rankColor = 'var(--accent-yellow)';
          else if (post.rank === 3) rankColor = 'rgba(255,127,63,1)';

          return (
            <div
              key={index}
              className="bg-[var(--surface-deep)] border border-[var(--hairline-strong)] rounded-[12px] p-[14px] space-y-[10px]"
            >
              <div className="flex items-start justify-between gap-[10px]">
                <span className="font-mono text-[13px] flex-shrink-0" style={{ color: rankColor }}>
                  #{post.rank}
                </span>
                <a
                  href={post.url || profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center font-label text-[10px] font-normal uppercase tracking-[1.5px] bg-[var(--surface-elevated)] border border-[var(--hairline-strong)] rounded-[6px] px-[8px] py-[4px] text-[var(--ink)] hover:text-[var(--link-hover)] transition-colors flex-shrink-0"
                >
                  BUKA
                </a>
              </div>
              <p className="font-sans text-[14px] leading-relaxed text-[var(--body-text)] break-words">
                {post.caption}
              </p>
              <div className="flex flex-wrap items-center gap-[8px]">
                <span className="font-label text-[11px] font-semibold bg-[rgba(17,255,153,0.10)] text-[#11ff99] px-[6px] py-[2px] rounded-[6px]">
                  {formatPercent(post.er)}
                </span>
                <span className="font-mono text-[12px] text-[var(--mute)]">
                  {post.date}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[rgba(255,255,255,0.06)] pt-[8px]">
                <div className="flex flex-col">
                  <span className="font-label text-[9px] uppercase tracking-[1.5px] text-[var(--stone)]">Views</span>
                  <span className="font-mono text-[13px] text-[var(--charcoal)]">{formatNumber(post.views)}</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="font-label text-[9px] uppercase tracking-[1.5px] text-[var(--stone)]">Eng</span>
                  <span className="font-mono text-[13px] text-[var(--charcoal)]">{formatNumber(post.likes + post.comments)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop/tablet: table layout */}
      <div className="hidden md:block bg-[var(--surface-deep)] border border-[var(--hairline-strong)] rounded-[12px] overflow-x-auto">
        <Table className="min-w-[600px]">
          <TableHeader>
            <TableRow className="border-b border-[var(--divider-soft)] hover:bg-transparent">
              <TableHead className="font-label text-[10px] font-normal uppercase tracking-[1.5px] text-[var(--stone)] w-[60px] text-center">RANK</TableHead>
              <TableHead className="font-label text-[10px] font-normal uppercase tracking-[1.5px] text-[var(--stone)]">CAPTION</TableHead>
              <TableHead className="font-label text-[10px] font-normal uppercase tracking-[1.5px] text-[var(--stone)] text-right">VIEWS</TableHead>
              <TableHead className="font-label text-[10px] font-normal uppercase tracking-[1.5px] text-[var(--stone)] text-right">ENG</TableHead>
              <TableHead className="w-[60px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {posts.map((post, index) => {
              let rankColor = 'var(--charcoal)';
              if (post.rank === 1) rankColor = 'var(--accent-yellow)';
              else if (post.rank === 3) rankColor = 'rgba(255,127,63,1)';

              return (
                <TableRow key={index} className="border-b border-[rgba(255,255,255,0.04)] hover:bg-transparent group">
                  <TableCell className="text-center font-mono text-[13px]" style={{ color: rankColor }}>
                    {post.rank}
                  </TableCell>
                  <TableCell>
                    <div className="space-y-[4px] py-[4px]">
                      <p className="font-sans text-[14px] text-[var(--body-text)] transition-colors group-hover:text-[var(--link-hover)]">
                        {post.caption}
                      </p>
                      <div className="flex items-center gap-[8px]">
                        <span className="font-label text-[11px] font-semibold bg-[rgba(17,255,153,0.10)] text-[#11ff99] px-[6px] py-[2px] rounded-[6px]">
                          {formatPercent(post.er)}
                        </span>
                        <span className="font-mono text-[12px] text-[var(--mute)]">
                          {post.date}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono text-[13px] text-[var(--charcoal)]">
                    {formatNumber(post.views)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-[13px] text-[var(--charcoal)]">
                    {formatNumber(post.likes + post.comments)}
                  </TableCell>
                  <TableCell>
                    <a 
                      href={post.url || profileUrl} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center justify-center font-label text-[10px] font-normal uppercase tracking-[1.5px] bg-[var(--surface-elevated)] border border-[var(--hairline-strong)] rounded-[6px] px-[8px] py-[4px] text-[var(--ink)] hover:text-[var(--link-hover)] transition-colors"
                    >
                      BUKA
                    </a>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
