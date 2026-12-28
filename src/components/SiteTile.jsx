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

export default function SiteTile({ site }) {
  return (
    <a
      href={site.url}
      target="_blank"
      rel="noopener"
      className="group relative flex min-h-[52px] items-center gap-3 rounded-md border border-line bg-surface px-3 py-2.5 transition-[border-color,background-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-ink hover:bg-surface-hover hover:shadow-[inset_2px_0_0_var(--accent)] active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span className="grid size-[30px] shrink-0 place-items-center">
        {site.mark ? (
          <span
            className="grid size-[26px] place-items-center rounded-sm border font-mono text-xs leading-none font-bold tracking-[-.03em]"
            style={{
              color: site.color,
              backgroundColor: `color-mix(in srgb, ${site.color} 17%, transparent)`,
              borderColor: `color-mix(in srgb, ${site.color} 32%, transparent)`,
            }}
          >
            {site.mark}
          </span>
        ) : (
          <img
            src={`${import.meta.env.BASE_URL}icons/${site.icon}.svg`}
            alt=""
            loading="lazy"
            className={`block size-[26px] object-contain ${
              MONO_ICONS.includes(site.icon) ? 'dark:invert' : ''
            }`}
          />
        )}
      </span>

      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="truncate text-sm font-semibold tracking-tight">{site.name}</span>
        <span className="truncate font-mono text-xs text-ink-3">{site.host}</span>
      </span>

      <span
        aria-hidden="true"
        className="ml-auto shrink-0 -translate-x-0.5 translate-y-0.5 font-mono text-xs text-accent opacity-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
      >
        ↗
      </span>
    </a>
  )
}
