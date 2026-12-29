import SearchIcon from './icons/SearchIcon.jsx'
import SunIcon from './icons/SunIcon.jsx'
import MoonIcon from './icons/MoonIcon.jsx'

export default function Header({ query, onQueryChange, searchRef, theme, onToggleTheme }) {
  return (
    <header className="sticky top-3 z-20 px-4 max-[760px]:px-3">
      <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-3 rounded-2xl border border-glass-border bg-glass px-5 py-3 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl max-[760px]:gap-2 max-[760px]:px-4 max-[760px]:py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <svg className="size-8 shrink-0 text-ink" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="2" width="9" height="9" rx="2" fill="currentColor" />
            <rect x="13" y="2" width="9" height="9" rx="2" fill="currentColor" opacity="0.5" />
            <rect x="2" y="13" width="9" height="9" rx="2" fill="currentColor" opacity="0.5" />
            <rect x="13" y="13" width="9" height="9" rx="2" className="fill-accent" />
          </svg>
          <div>
            <h1 className="m-0 text-lg leading-6 font-bold tracking-tight">常用网址</h1>
            <p className="mt-0.5 mb-0 font-mono text-[11px] tracking-[.2em] text-ink-3">
              bookmarks · workbench
            </p>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end gap-2 max-[760px]:basis-full">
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
              className="h-9 w-full rounded-lg border border-glass-border bg-surface pr-3 pl-[30px] font-mono text-xs text-ink outline-none transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] placeholder:text-ink-3 focus:border-accent focus:shadow-[0_0_0_3px_var(--glow)]"
            />
          </label>
          <button
            type="button"
            title="切换浅色 / 深色"
            aria-label="切换主题"
            onClick={onToggleTheme}
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg border border-glass-border bg-surface p-0 text-ink-2 transition-[color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-accent hover:text-accent active:translate-y-px active:scale-[0.98] [&_svg]:block [&_svg]:size-4"
          >
            {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </div>
    </header>
  )
}
