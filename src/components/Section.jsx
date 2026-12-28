import SiteTile from './SiteTile.jsx'

export default function Section({ name, en, items }) {
  return (
    <section className="pt-8">
      <div className="flex items-baseline gap-3">
        <h2 className="m-0 text-base leading-6 font-semibold tracking-tight whitespace-nowrap">{name}</h2>
        <span className="truncate font-mono text-xs tracking-[.16em] text-ink-3 max-[760px]:hidden">
          {en}
        </span>
        <span className="h-px min-w-3 flex-1 -translate-y-1 bg-line" />
      </div>

      <div className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(206px,1fr))] gap-2.5 max-[760px]:grid-cols-[repeat(auto-fill,minmax(150px,1fr))] max-[760px]:gap-2">
        {items.map((site) => (
          <SiteTile key={site.url} site={site} />
        ))}
      </div>
    </section>
  )
}
