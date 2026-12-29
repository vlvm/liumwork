// 近黑色的品牌图标在深色主题下需要反色，否则几乎看不见
const MONO_ICONS = [
  'tabler',
  'grok',
  'openai',
  'claude',
  'kimi',
  'mdn',
  'github',
  'nextjs',
  'simpleicons',
  'socketdotio',
  'threedotjs',
  'shadcnui',
  'unsplash',
  'codepen',
  'codesandbox',
  'angular',
  'radixui',
  'quasar',
  'swr',
  'heroui',
  'expo',
]

export default function SiteTile({ site, pinned = false, onTogglePin }) {
  return (
    <div
      className="group relative flex min-h-[56px] items-center gap-3 rounded-xl border border-line bg-surface px-3 py-3 backdrop-blur-sm transition-[border-color,background-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface-hover hover:shadow-[0_8px_24px_-10px_var(--glow),inset_0_1px_0_0_rgba(255,255,255,0.06)] active:translate-y-0 active:scale-[0.99]"
    >
      <a
        href={site.url}
        target="_blank"
        rel="noopener"
        className="flex min-w-0 flex-1 items-center gap-3"
      >
        <span className="grid size-[34px] shrink-0 place-items-center rounded-lg border border-line bg-paper-2/60">
          {site.mark ? (
            <span
              className="grid size-[22px] place-items-center rounded-md font-mono text-xs leading-none font-bold tracking-[-.03em]"
              style={{
                color: site.color,
                backgroundColor: `color-mix(in srgb, ${site.color} 18%, transparent)`,
              }}
            >
              {site.mark}
            </span>
          ) : (
            <img
              src={`${import.meta.env.BASE_URL}icons/${site.icon}.svg`}
              alt=""
              loading="lazy"
              className={`block size-[20px] object-contain ${
                MONO_ICONS.includes(site.icon) ? 'dark:invert' : ''
              }`}
            />
          )}
        </span>

        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="truncate text-[13px] font-semibold tracking-tight text-ink">
            {site.name}
          </span>
          <span className="truncate font-mono text-[11px] text-ink-3">{site.host}</span>
        </span>
      </a>

      {/* 置顶 / 取消置顶 */}
      {onTogglePin && (
        <button
          type="button"
          title={pinned ? '取消收藏' : '置顶到「我的收藏」（最多 10 个）'}
          aria-label={pinned ? '取消收藏' : '置顶到我的收藏'}
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            onTogglePin(site.url)
          }}
          className={`ml-auto shrink-0 cursor-pointer rounded-md p-1 transition-[color,transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-90 ${
            pinned
              ? 'text-accent hover:bg-accent/15'
              : 'text-ink-3 opacity-0 group-hover:opacity-100 hover:bg-surface-hover hover:text-ink-2'
          }`}
        >
          <svg viewBox="0 0 24 24" className="block size-3.5" fill={pinned ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 17.27L5.82 21 7.45 13.22 2 8.24l7.19-.62L12 1l2.81 6.62L22 8.24l-5.45 4.98L18.18 21z" />
          </svg>
        </button>
      )}
    </div>
  )
}
