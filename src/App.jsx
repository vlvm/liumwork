import { useEffect, useMemo, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Section from './components/Section.jsx'
import Footer from './components/Footer.jsx'
import useTheme from './hooks/useTheme.js'
import { GROUPS, TOTAL } from './data/sites.js'

function matches(site, keyword) {
  if (!keyword) return true
  return `${site.name} ${site.host} ${site.kw ?? ''}`.toLowerCase().includes(keyword)
}

export default function App() {
  const [query, setQuery] = useState('')
  const searchRef = useRef(null)
  const { theme, toggleTheme } = useTheme()

  const keyword = query.trim().toLowerCase()

  const groups = useMemo(
    () =>
      GROUPS.map((group) => ({
        ...group,
        items: group.items.filter((site) => matches(site, keyword)),
      })).filter((group) => group.items.length > 0),
    [keyword],
  )

  const shown = groups.reduce((n, group) => n + group.items.length, 0)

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
        {groups.map((group) => (
          <Section key={group.name} name={group.name} en={group.en} items={group.items} />
        ))}
        {groups.length === 0 && (
          <div className="pt-20 pb-10 text-center font-mono text-xs text-ink-3">
            没有匹配的站点 —— 换个关键词试试
          </div>
        )}
      </main>

      <Footer shown={shown} total={TOTAL} filtering={Boolean(keyword)} />
    </>
  )
}
