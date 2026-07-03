import { Link, useRoute } from 'wouter';
import { useQueryClient } from '@tanstack/react-query';
import { useRefreshAccountData, getGetAccountAnalyticsQueryKey } from '@workspace/api-client-react';

export function Navbar({
  filter,
  setFilter
}: {
  filter: 'ALL' | 'TIKTOK' | 'INSTAGRAM';
  setFilter: (f: 'ALL' | 'TIKTOK' | 'INSTAGRAM') => void;
}) {
  const [isAccountPage, params] = useRoute('/account/:slug');
  const queryClient = useQueryClient();
  const refreshMutation = useRefreshAccountData();

  const handleRefresh = () => {
    if (params?.slug) {
      refreshMutation.mutate({ slug: params.slug }, {
        onSuccess: (newData) => {
          queryClient.setQueryData(getGetAccountAnalyticsQueryKey(params.slug!), newData);
        }
      });
    }
  };

  const refreshLabel = refreshMutation.isPending
    ? 'Memuat...'
    : refreshMutation.isSuccess
      ? 'Diperbarui \u2713'
      : 'Muat Ulang';

  return (
    <header
      className="sticky top-0 z-50 w-full flex items-center"
      style={{
        backgroundColor: 'rgba(8,6,22,0.92)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)'
      }}
    >
      <div className="container mx-auto px-3 sm:px-4 md:px-8 flex flex-wrap items-center justify-between gap-y-2 gap-x-3 py-2 md:h-[60px] md:py-0 w-full md:relative">

        {/* Left: Logo — icon + wordmark */}
        <div className="flex items-center min-w-0 flex-shrink-0">
          <Link href="/" className="flex items-center gap-2 sm:gap-[10px] group min-w-0">
            {/* Icon mark */}
            <svg
              width="20" height="20" viewBox="0 0 22 22" fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-shrink-0 sm:w-[22px] sm:h-[22px]"
            >
              <rect x="2" y="10" width="3" height="10" rx="1.5" fill="var(--tiktok)" />
              <rect x="7" y="6" width="3" height="14" rx="1.5" fill="var(--tiktok)" opacity="0.75" />
              <rect x="12" y="2" width="3" height="18" rx="1.5" fill="var(--tiktok)" opacity="0.55" />
              <rect x="17" y="7" width="3" height="13" rx="1.5" fill="var(--instagram)" />
            </svg>
            <span
              className="font-dotmatrix font-bold text-[16px] sm:text-[20px] tracking-[1px] sm:tracking-[2px] text-[#fcfdff] transition-opacity group-hover:opacity-80 whitespace-nowrap"
            >
              TITAN PRO
            </span>
          </Link>
        </div>

        {/* Right: Refresh on account page */}
        <div className="flex items-center flex-shrink-0 order-2 md:order-3">
          {isAccountPage && (
            <button
              onClick={handleRefresh}
              disabled={refreshMutation.isPending}
              className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[1px] sm:tracking-[1.5px] rounded-[6px] h-[30px] sm:h-[34px] px-[10px] sm:px-[14px] flex items-center justify-center transition-colors disabled:opacity-50 whitespace-nowrap"
              style={{ backgroundColor: '#fcfdff', color: '#000000' }}
            >
              {refreshLabel}
            </button>
          )}
        </div>

        {/* Platform filter pills — hidden on account pages since they don't apply there */}
        {!isAccountPage && (
          <div className="flex justify-center order-3 md:order-2 w-full md:w-auto md:absolute md:left-1/2 md:-translate-x-1/2">
            <div className="flex items-center gap-[4px] sm:gap-[6px] p-[3px] rounded-full overflow-x-auto max-w-full" style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
              {(['ALL', 'TIKTOK', 'INSTAGRAM'] as const).map((f) => {
                const isActive = filter === f;
                let activeBg = 'transparent';
                let activeColor = 'var(--charcoal)';

                if (isActive) {
                  if (f === 'ALL') { activeBg = '#fcfdff'; activeColor = '#000000'; }
                  else if (f === 'TIKTOK') { activeBg = 'var(--tiktok)'; activeColor = '#000000'; }
                  else if (f === 'INSTAGRAM') { activeBg = 'var(--instagram)'; activeColor = '#ffffff'; }
                }

                return (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className="font-label text-[9px] sm:text-[10px] font-semibold uppercase tracking-[1px] sm:tracking-[1.5px] px-[10px] sm:px-[12px] py-[5px] rounded-full transition-all duration-150 whitespace-nowrap flex-shrink-0"
                    style={{ backgroundColor: activeBg, color: activeColor }}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
