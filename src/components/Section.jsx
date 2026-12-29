import SiteTile from './SiteTile.jsx'

export default function Section({ name, en, items, index, pinnedUrls, onTogglePin }) {
  const num = String(index + 1).padStart(2, '0')

  return (
    <section className="pt-10 max-[760px]:pt-7">
      <div className="flex items-end gap-3">
        <span className="font-mono text-xs leading-none font-semibold tracking-[.2em] text-accent opacity-80">
          {num}
        </span>
        <h2 className="m-0 text-lg leading-6 font-bold tracking-tight whitespace-nowrap max-[760px]:text-base">
          {name}
        </h2>
        <span className="pb-0.5 truncate font-mono text-[11px] tracking-[.18em] uppercase text-ink-3 max-[760px]:hidden">
          {en}
        </span>
        <span className="mb-1.5 h-px min-w-3 flex-1 bg-gradient-to-r from-line to-transparent" />
      </div>

      <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(206px,1fr))] gap-2.5 max-[760px]:grid-cols-[repeat(auto-fill,minmax(150px,1fr))] max-[760px]:gap-2">
        {items.map((site) => (
          <SiteTile
            key={site.url}
            site={site}
            pinned={pinnedUrls?.includes(site.url)}
            onTogglePin={onTogglePin}
          />
        ))}
      </div>
    </section>
  )
}
