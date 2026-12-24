export default function Footer({ shown, total, filtering }) {
  return (
    <footer className="mt-11 border-t border-line">
      <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-8 pt-4 pb-11 font-mono text-[10.5px] tracking-[.03em] text-ink-3 max-[760px]:px-5 max-[760px]:pb-9">
        <span>
          {filtering
            ? `匹配 ${shown} / ${total} 个站点`
            : `共 ${total} 个站点 · 点击即在新标签页打开`}
        </span>
        <span>
          按{' '}
          <kbd className="rounded-[3px] border border-line-2 px-[5px] py-px font-mono text-[10px] text-ink-2">
            /
          </kbd>{' '}
          搜索 ·{' '}
          <kbd className="rounded-[3px] border border-line-2 px-[5px] py-px font-mono text-[10px] text-ink-2">
            Esc
          </kbd>{' '}
          清空 · 图标均为本地文件
        </span>
      </div>
    </footer>
  )
}
