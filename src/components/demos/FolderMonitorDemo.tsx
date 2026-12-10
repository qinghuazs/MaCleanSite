import { ArrowDown, Bell, BellOff, FileText, Folder, Package } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { formatSize, monitoredFolders, type MonitoredFolderDemo } from '../../content/demo'
import { useLang, type L } from '../../i18n'
import { site } from '../../site.config'
import { ButtonLink } from '../ui'
import { Checkbox, DemoDialog, TrafficLights, WindowFrame } from './chrome'
import { useFitScreen } from './useFitScreen'

// 目录监控演示：切换 3 个工作目录、按大小或修改时间排序、实时勾选对比阈值刻度与预计占用；
// 点「移到废纸篓…」仅弹出「这是演示」的提示，不执行任何操作

type SortMode = 'largest' | 'oldest'

const roundGb = (v: number) => Math.max(0, Math.round(v * 100) / 100)
const pct = (v: number, total: number) => `${Math.min(100, Math.max(0, (v / Math.max(total, 0.01)) * 100))}%`
const totalGb = (folder: MonitoredFolderDemo) => roundGb(folder.files.reduce((sum, f) => sum + f.gb, 0))

export function FolderMonitorDemo() {
  const { t, lang } = useLang()
  const frame = useRef<HTMLDivElement>(null)
  const [activeId, setActiveId] = useState(monitoredFolders[0].id)
  const [sort, setSort] = useState<SortMode>('largest')
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [notice, setNotice] = useState(false)

  const active = monitoredFolders.find((f) => f.id === activeId) ?? monitoredFolders[0]
  const occupied = totalGb(active)
  const threshold = active.thresholdGb

  // 宽屏上窗口和标题/介绍合起来占满一屏，切换目录时若有额外一行状态变化也能平滑适配
  useFitScreen(frame, lang, `${active.id}:${selected.size > 0 ? 'est' : 'idle'}`, { maxExtra: 120 })

  const sortedFiles = useMemo(() => {
    return [...active.files].sort((a, b) => {
      if (sort === 'largest') {
        if (b.gb !== a.gb) return b.gb - a.gb
        return a.modified.localeCompare(b.modified)
      }
      const dateCmp = a.modified.localeCompare(b.modified)
      return dateCmp !== 0 ? dateCmp : b.gb - a.gb
    })
  }, [active, sort])

  const selectedFiles = active.files.filter((f) => selected.has(f.id))
  const selectedGb = roundGb(selectedFiles.reduce((sum, f) => sum + f.gb, 0))
  const projectedGb = roundGb(occupied - selectedGb)
  const scaleMax = Math.max(occupied, threshold ?? 0, 1) * 1.06

  const selectFolder = (id: string) => {
    if (id === active.id) return
    setActiveId(id)
    setSelected(new Set())
  }

  const toggleFile = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const statusBadge = (folder: MonitoredFolderDemo): { text: L; cls: string } => {
    const size = totalGb(folder)
    if (folder.thresholdGb === null) {
      return { text: { zh: '未开启提醒', en: 'Alerts off' }, cls: 'text-win-subtle' }
    }
    if (size > folder.thresholdGb) {
      const over = roundGb(size - folder.thresholdGb)
      return { text: { zh: `超出 ${formatSize(over)}`, en: `Over by ${formatSize(over)}` }, cls: 'text-warn' }
    }
    if (size === folder.thresholdGb) {
      return { text: { zh: '已达阈值', en: 'At limit' }, cls: 'text-warn' }
    }
    return { text: { zh: '低于阈值', en: 'Under limit' }, cls: 'text-good' }
  }

  const projectedSummary = () => {
    if (threshold === null) {
      return {
        text: t({ zh: `预计减少 ${formatSize(selectedGb)}`, en: `Reduces by ${formatSize(selectedGb)}` }),
        color: 'text-good',
        barColor: 'var(--good)',
      }
    }
    if (projectedGb > threshold) {
      const over = roundGb(projectedGb - threshold)
      return {
        text: t({ zh: `仍超出 ${formatSize(over)}`, en: `Still ${formatSize(over)} over` }),
        color: 'text-warn',
        barColor: '#f6ae65',
      }
    }
    if (projectedGb === threshold) {
      return {
        text: t({ zh: '恰好等于阈值', en: 'Right at limit' }),
        color: 'text-warn',
        barColor: '#f6ae65',
      }
    }
    const left = roundGb(threshold - projectedGb)
    return {
      text: t({ zh: `低于阈值，剩余 ${formatSize(left)}`, en: `${formatSize(left)} below limit` }),
      color: 'text-good',
      barColor: 'var(--good)',
    }
  }

  const badge = statusBadge(active)
  const overThreshold = threshold !== null && occupied > threshold
  const baseFill = threshold !== null && overThreshold ? threshold : occupied
  const overFill = threshold !== null && overThreshold ? roundGb(occupied - threshold) : 0
  const projection = selectedFiles.length > 0 ? projectedSummary() : null

  return (
    <WindowFrame ref={frame} className="rounded-[10px] p-2.5 desk:flex desk:flex-col desk:rounded-[14px] desk:px-[22px] desk:py-4">
      <div className="hidden items-center justify-between desk:flex">
        <TrafficLights className="w-10" />
        <p className="text-[13px] text-win-subtle">{t({ zh: '演示数据', en: 'Demo data' })}</p>
      </div>

      {/* 目录切换条 */}
      <div className="flex flex-wrap items-center justify-between gap-2 desk:mt-3">
        <div role="tablist" aria-label={t({ zh: '监控目录', en: 'Monitored folders' })} className="grid w-full grid-cols-1 gap-1.5 sm:grid-cols-3 desk:gap-2.5">
          {monitoredFolders.map((folder) => {
            const on = folder.id === active.id
            const size = totalGb(folder)
            const st = statusBadge(folder)
            return (
              <button
                key={folder.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => selectFolder(folder.id)}
                className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors desk:px-3 desk:py-2 ${
                  on ? 'border-accent/55 bg-[#1b2439]' : 'border-win-line bg-win-panel/80 hover:bg-win-row/60'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <Folder aria-hidden="true" className={`size-4 shrink-0 ${on ? 'text-accent' : 'text-win-muted'}`} />
                  <div className="min-w-0">
                    <p className="truncate text-[13px] leading-[18px] font-semibold desk:text-[14px]">{t(folder.name)}</p>
                    <p className={`truncate text-[11px] leading-[15px] ${st.cls}`}>{t(st.text)}</p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[12px] text-win-ink desk:text-[13px]">{formatSize(size)}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 容量对照卡（含共享阈值刻度与实时预估） */}
      <div className="mt-2 rounded-xl border border-win-line bg-win-panel p-3 desk:mt-3 desk:px-4 desk:py-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[15px] leading-[22px] font-bold desk:text-[17px] desk:leading-6">{t(active.name)}</p>
              <span className="font-mono text-[11.5px] text-win-subtle desk:text-[12.5px]">{active.path}</span>
            </div>
            <p className={`mt-0.5 text-[12px] font-medium desk:text-[13px] ${badge.cls}`}>{t(badge.text)}</p>
          </div>
          <div className="flex items-center gap-2">
            {threshold !== null ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3a425a] bg-[#161e30] px-2.5 py-1 text-[11px] text-win-muted desk:text-[12px]">
                <Bell aria-hidden="true" className="size-3 text-accent" />
                {t({ zh: `提醒阈值 ${formatSize(threshold)}`, en: `Threshold ${formatSize(threshold)}` })}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-win-line bg-[#131826] px-2.5 py-1 text-[11px] text-win-subtle desk:text-[12px]">
                <BellOff aria-hidden="true" className="size-3" />
                {t({ zh: '未开启提醒', en: 'Alerts off' })}
              </span>
            )}
          </div>
        </div>

        {/* 当前占用对照条 */}
        <div className="mt-2.5 space-y-2">
          <div>
            <div className="mb-1 flex items-baseline justify-between text-[11.5px] desk:text-[12.5px]">
              <span className="text-win-muted">{t({ zh: '当前占用', en: 'Current usage' })}</span>
              <span className="font-mono font-semibold text-win-ink">{formatSize(occupied)}</span>
            </div>
            <div className="relative h-2.5 overflow-hidden rounded-full bg-[#22293c]">
              <div className="flex h-full overflow-hidden rounded-full transition-all duration-200" style={{ width: pct(occupied, scaleMax) }}>
                <span className="h-full" style={{ width: pct(baseFill, occupied), background: '#8d9bff' }} />
                {overFill > 0 && <span className="h-full" style={{ width: pct(overFill, occupied), background: '#f6ae65' }} />}
              </div>
              {threshold !== null && (
                <span
                  aria-hidden="true"
                  style={{ left: pct(threshold, scaleMax) }}
                  className="absolute inset-y-0 w-[2px] -translate-x-px bg-white/85"
                />
              )}
            </div>
          </div>

          {projection ? (
            <div>
              <div className="mb-1 flex items-baseline justify-between gap-2 text-[11.5px] desk:text-[12.5px]">
                <span className="text-win-muted">{t({ zh: '移走后预计', en: 'Projected after moving' })}</span>
                <span className="font-mono">
                  <span className="font-semibold text-win-ink">{formatSize(projectedGb)}</span>
                  <span className={`ml-2 font-sans ${projection.color}`}>{projection.text}</span>
                </span>
              </div>
              <div className="relative h-2.5 overflow-hidden rounded-full bg-[#22293c]">
                <div
                  className="h-full rounded-full transition-all duration-200"
                  style={{ width: pct(projectedGb, scaleMax), background: projection.barColor }}
                />
                {threshold !== null && (
                  <span
                    aria-hidden="true"
                    style={{ left: pct(threshold, scaleMax) }}
                    className="absolute inset-y-0 w-[2px] -translate-x-px bg-white/85"
                  />
                )}
              </div>
            </div>
          ) : (
            <p className="text-[11.5px] text-win-subtle desk:text-[12px]">
              {t({ zh: '勾选下方文件，可按同一阈值刻度实时对比移走后的预计占用。', en: 'Select items below to preview projected usage against the same threshold line.' })}
            </p>
          )}
        </div>
      </div>

      {/* 文件清单卡 */}
      <div className="mt-2 rounded-lg border border-[#2b3244] bg-[#0c1019]/60 px-2.5 py-2 desk:mt-3 desk:flex desk:flex-1 desk:flex-col desk:rounded-xl desk:px-4 desk:py-3">
        <div className="flex flex-wrap items-center justify-between gap-2 px-0.5 text-[11px] text-win-muted desk:text-[13px]">
          <p className="font-medium desk:text-[14.5px]">
            {t({ zh: `文件清单 · ${sortedFiles.length} 项`, en: `Items · ${sortedFiles.length}` })}
          </p>
          <div role="group" aria-label={t({ zh: '排序方式', en: 'Sort order' })} className="inline-flex rounded-lg border border-win-line bg-win-panel p-0.5">
            {(
              [
                { id: 'largest', label: { zh: '最大文件', en: 'Largest' } },
                { id: 'oldest', label: { zh: '最久未修改', en: 'Oldest' } },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={sort === opt.id}
                onClick={() => setSort(opt.id)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors desk:text-[12.5px] ${
                  sort === opt.id ? 'bg-tab-on font-semibold text-tab-on-ink' : 'text-win-muted hover:text-win-ink'
                }`}
              >
                {t(opt.label)}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-1.5 desk:mt-2 desk:min-h-[212px] desk:flex-1 desk:basis-0 desk:overflow-y-auto desk:[scrollbar-color:#3a425a_transparent] desk:[scrollbar-width:thin]">
          {sortedFiles.map((file) => {
            const on = selected.has(file.id)
            return (
              <li
                key={file.id}
                onClick={() => toggleFile(file.id)}
                className={`flex cursor-pointer items-center gap-2.5 rounded-lg border-b border-[#2b3244] px-1.5 py-2 transition-colors last:border-b-0 desk:gap-3.5 desk:px-2 ${
                  on ? 'bg-[#192237]/75' : 'hover:bg-win-row/45'
                }`}
              >
                <Checkbox state={on ? 'on' : 'off'} label={t(file.name)} onChange={() => toggleFile(file.id)} size={15} />
                <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-win-row text-win-muted desk:size-8">
                  {file.isPackage ? <Package aria-hidden="true" className="size-4 text-accent" /> : <FileText aria-hidden="true" className="size-4" />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-[12.5px] leading-[18px] font-medium text-win-ink desk:text-[14px] desk:leading-[20px]">{t(file.name)}</p>
                    {file.isPackage && (
                      <span className="shrink-0 rounded bg-[#232c42] px-1.5 py-0.5 text-[10px] leading-none font-medium text-accent">
                        {t({ zh: '包', en: 'Package' })}
                      </span>
                    )}
                  </div>
                  {file.subdir && <p className="truncate text-[11px] leading-4 text-win-subtle desk:text-[12px]">{t(file.subdir)}</p>}
                </div>
                <span className="hidden shrink-0 font-mono text-[12px] text-win-subtle desk:inline">{file.modified}</span>
                <span className="w-[74px] shrink-0 text-right font-mono text-[12.5px] font-semibold text-win-ink desk:w-[84px] desk:text-[14px]">
                  {formatSize(file.gb)}
                </span>
              </li>
            )
          })}
        </ul>
      </div>

      {/* 底栏：取消勾选、选中统计与移到废纸篓 */}
      <div className="mt-2 flex flex-wrap items-center gap-2 desk:mt-3 desk:flex-nowrap desk:gap-3">
        <button
          type="button"
          disabled={selectedFiles.length === 0}
          onClick={() => setSelected(new Set())}
          className="rounded-md border border-[#2a3040] bg-[#151822] px-2.5 py-1.5 text-[11.5px] leading-4 font-medium text-win-muted disabled:cursor-default disabled:opacity-50 desk:px-3 desk:text-[13.5px] desk:leading-5"
        >
          {t({ zh: '全不选', en: 'Clear' })}
        </button>
        <p className="order-last basis-full px-0.5 text-[12px] font-medium text-win-muted desk:order-none desk:min-w-0 desk:flex-1 desk:basis-0 desk:truncate desk:text-[14.5px]">
          {selectedFiles.length > 0
            ? t({
                zh: `已选 ${selectedFiles.length} 项\u2002·\u2002预计减少 ${formatSize(selectedGb)}`,
                en: `${selectedFiles.length} selected\u2002·\u2002Reduces by ${formatSize(selectedGb)}`,
              })
            : t({ zh: '默认一项未选 · 勾选项才会移到废纸篓', en: 'Nothing selected by default · Only checked items move to Trash' })}
        </p>
        <button
          type="button"
          disabled={selectedFiles.length === 0}
          onClick={() => setNotice(true)}
          className="ml-auto rounded-full bg-ink px-3.5 py-1.5 text-[12px] leading-4 font-medium text-on-accent disabled:cursor-default disabled:bg-[#828996] disabled:text-[#4f5d75] desk:px-4 desk:text-[14px] desk:leading-5"
        >
          {t({ zh: '移到废纸篓…', en: 'Move to Trash…' })}
        </button>
      </div>

      {notice && (
        <DemoDialog label={t({ zh: '这是演示', en: 'This is a demo' })} onClose={() => setNotice(false)}>
          <p className="text-[17px] leading-[26px] font-bold">{t({ zh: '这是演示', en: 'This is a demo' })}</p>
          <p className="mt-3 text-[14px] leading-[22px] text-muted">
            {t({
              zh: '这里不会移动任何文件。下载 MaClean 后，添加你的工作目录即可统计并在超限时收到通知，选中的文件会安全移入废纸篓。',
              en: 'Nothing is moved here. Download MaClean to monitor your own folders, get threshold alerts, and safely move selected items to the Trash.',
            })}
          </p>
          <div className="mt-4 flex flex-col-reverse gap-2.5 desk:flex-row desk:justify-end">
            <button
              type="button"
              onClick={() => setNotice(false)}
              className="inline-flex h-10 items-center justify-center rounded-full border border-line bg-surface px-[19px] text-[14px] font-medium hover:bg-raised"
            >
              {t({ zh: '继续看演示', en: 'Keep exploring' })}
            </button>
            <ButtonLink href={site.downloadUrl || null} size="sm" download disabledLabel={t({ zh: '即将开放下载', en: 'Download coming soon' })} className="px-[19px]">
              {t({ zh: '下载 MaClean', en: 'Download MaClean' })}
              <ArrowDown aria-hidden="true" className="size-4" strokeWidth={2.2} />
            </ButtonLink>
          </div>
        </DemoDialog>
      )}
    </WindowFrame>
  )
}
