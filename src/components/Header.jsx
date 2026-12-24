import SearchIcon from './icons/SearchIcon.jsx'
import SunIcon from './icons/SunIcon.jsx'
import MoonIcon from './icons/MoonIcon.jsx'

export default function Header({ query, onQueryChange, searchRef, theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper">
      <div className="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-6 px-8 pt-5 pb-5 max-[760px]:flex-wrap max-[760px]:gap-3 max-[760px]:px-5 max-[760px]:pt-4 max-[760px]:pb-3.5">
        <div className="flex min-w-0 items-center gap-3">
          <svg className="size-[34px] shrink-0 text-ink" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="2" width="9" height="9" rx="1.6" fill="currentColor" />
            <rect x="13" y="2" width="9" height="9" rx="1.6" fill="currentColor" />
            <rect x="2" y="13" width="9" height="9" rx="1.6" fill="currentColor" />
            <rect x="13" y="13" width="9" height="9" rx="1.6" className="fill-accent" />
          </svg>
          <div>
            <h1 className="m-0 text-[19px] leading-tight font-[650] tracking-[.01em]">前端工作台</h1>
            <p className="mt-[3px] mb-0 font-mono text-[10px] uppercase tracking-[.2em] text-ink-3">
              frontend workbench · bookmarks
            </p>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end gap-2.5 max-[760px]:flex-1 max-[760px]:basis-full">
          <label className="relative block w-[min(300px,100%)] max-[760px]:w-auto max-[760px]:flex-1">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-ink-3" />
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="搜索站点，按 / 聚焦"
              autoComplete="off"
              spellCheck="false"
              className="h-9 w-full rounded border border-line bg-surface pr-3 pl-[30px] font-mono text-xs text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink-3 focus:border-ink focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_14%,transparent)]"
            />
          </label>
          <button
            type="button"
            title="切换浅色 / 深色"
            aria-label="切换主题"
            onClick={onToggleTheme}
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded border border-line bg-surface p-0 text-ink-2 transition-colors hover:border-ink hover:text-ink [&_svg]:block [&_svg]:size-4"
          >
            {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </div>
    </header>
  )
}
