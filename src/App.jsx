import { useEffect, useMemo, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Section from './components/Section.jsx'
import SiteTile from './components/SiteTile.jsx'
import Footer from './components/Footer.jsx'
import useTheme from './hooks/useTheme.js'
import { ALL_GROUPS, TOTAL } from './data/sites.js'

const PIN_KEY = 'fb-pinned-urls'
const PIN_LIMIT = 10

// 展开所有站点，便于按 url 查找
const ALL_SITES = ALL_GROUPS.flatMap((g) => g.items)

function readPinned() {
  try {
    const raw = localStorage.getItem(PIN_KEY)
    const arr = raw ? JSON.parse(raw) : []
    return Array.isArray(arr) ? arr.slice(0, PIN_LIMIT) : []
  } catch {
    return []
  }
}

function matches(site, keyword) {
  if (!keyword) return true
  return `${site.name} ${site.host} ${site.kw ?? ''}`.toLowerCase().includes(keyword)
}

export default function App() {
  const [query, setQuery] = useState('')
  const [pinned, setPinned] = useState(readPinned)
  const searchRef = useRef(null)
  const { theme, toggleTheme } = useTheme()

  const keyword = query.trim().toLowerCase()

  useEffect(() => {
    try {
      localStorage.setItem(PIN_KEY, JSON.stringify(pinned))
    } catch {
      // 隐私模式写入失败可忽略
    }
  }, [pinned])

  const togglePin = (url) => {
    setPinned((prev) => {
      if (prev.includes(url)) return prev.filter((u) => u !== url)
      if (prev.length >= PIN_LIMIT) return prev // 最多 10 个
      return [...prev, url]
    })
  }

  // 收藏分区（按固定顺序展示已置顶站点）
  const pinnedItems = useMemo(
    () => pinned.map((u) => ALL_SITES.find((s) => s.url === u)).filter(Boolean),
    [pinned],
  )

  // 其余分区（搜索过滤；已置顶站点仍保留在原分区中）
  const groups = useMemo(
    () =>
      ALL_GROUPS.map((group) => ({
        ...group,
        items: group.items.filter((site) => matches(site, keyword)),
      })).filter((group) => group.items.length > 0),
    [keyword],
  )

  const shownGroupsCount = groups.reduce((n, g) => n + g.items.length, 0)
  const shown = shownGroupsCount + (keyword ? pinnedItems.filter((s) => matches(s, keyword)).length : pinnedItems.length)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // 快捷键：/ 聚焦搜索，Esc 清空
  useEffect(() => {
    function onKeyDown(e) {
      const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName ?? '')

      if (e.key === '/' && !typing) {
        e.preventDefault()
        searchRef.current?.focus()
        searchRef.current?.select()
      }

      if (e.key === 'Escape' && typing) {
        setQuery('')
        searchRef.current?.blur()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <Header
        query={query}
        onQueryChange={setQuery}
        searchRef={searchRef}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="mx-auto w-full max-w-[1180px] px-8 pb-2 max-[760px]:px-5">
        {/* 我的收藏：置顶站点展示在最前面 */}
        {pinnedItems.length > 0 && (
          <section className="pt-10 max-[760px]:pt-7">
            <div className="flex items-end gap-3">
              <span className="font-mono text-xs leading-none font-semibold tracking-[.2em] text-accent opacity-80">★</span>
              <h2 className="m-0 text-lg leading-6 font-bold tracking-tight whitespace-nowrap max-[760px]:text-base">
                我的收藏
              </h2>
              <span className="pb-0.5 truncate font-mono text-[11px] tracking-[.18em] uppercase text-ink-3 max-[760px]:hidden">
                pinned · {pinnedItems.length}/{PIN_LIMIT}
              </span>
              <span className="mb-1.5 h-px min-w-3 flex-1 bg-gradient-to-r from-line to-transparent" />
            </div>
            <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(206px,1fr))] gap-2.5 max-[760px]:grid-cols-[repeat(auto-fill,minmax(150px,1fr))] max-[760px]:gap-2">
              {pinnedItems.map((site) => (
                <SiteTile key={site.url} site={site} pinned onTogglePin={togglePin} />
              ))}
            </div>
          </section>
        )}

        {groups.map((group, i) => (
          <Section key={group.name} index={i} name={group.name} en={group.en} items={group.items} pinnedUrls={pinned} onTogglePin={togglePin} />
        ))}
        {groups.length === 0 && pinnedItems.length === 0 && (
          <div className="pt-20 pb-10 text-center font-mono text-sm text-ink-3">
            没有匹配的站点 —— 换个关键词试试
          </div>
        )}
      </main>

      <Footer shown={shown} total={TOTAL} filtering={Boolean(keyword)} />
    </>
  )
}
