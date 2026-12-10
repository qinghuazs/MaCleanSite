import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BellRing, Check, ChevronDown, Lock, Scale, SquareTerminal } from 'lucide-react'
import { Fragment, useState, type ReactNode } from 'react'
import { FolderMonitorDemo } from '../components/demos/FolderMonitorDemo'
import { McpDemo } from '../components/demos/McpDemo'
import { ScanDemo } from '../components/demos/ScanDemo'
import { SystemDataDemo } from '../components/demos/SystemDataDemo'
import { UninstallDemo } from '../components/demos/UninstallDemo'
import { HeroNebula } from '../components/nebula/HeroNebula'
import { StarSky } from '../components/nebula/StarSky'
import { ButtonLink } from '../components/ui'
import { usePagedScroll } from '../components/usePagedScroll'
import { useLang, type L } from '../i18n'
import { links } from '../paths'
import { macs, purchaseUrl, site } from '../site.config'

// 首页：首屏 → 功能（系统数据、扫描结果、目录监控、卸载应用、MCP 五个演示）→ 由你决定 → 价格与激活 → 常见问题 → 下载

const l = links(0)
const comingSoon: L = { zh: '即将开放下载', en: 'Download coming soon' }

export function Home() {
  // 宽屏上整页是一页一页翻的（首屏、系统数据、扫描结果、卸载应用、MCP、四张卡片、价格、常见问题、下载），带 data-page 的区块就是一页；
  // 翻过最后一页是页脚，普通滚动
  usePagedScroll()
  return (
    <>
      <Hero />
      <Features />
      <Safety />
      <Pricing />
      <Faq />
      <Download />
    </>
  )
}

function DownloadButton({ className }: { className?: string }) {
  const { t } = useLang()
  return (
    <ButtonLink href={site.downloadUrl || null} download disabledLabel={t(comingSoon)} className={className}>
      {t({ zh: `下载 ${site.name}`, en: `Download ${site.name}` })}
      <ArrowDown aria-hidden="true" className="size-4" strokeWidth={2.2} />
    </ButtonLink>
  )
}

function Hero() {
  const { t, lang } = useLang()
  // 首屏占满一屏：高度是窗口高度减去页头（66 / 76 加 1px 底边），内容在里面上下居中。
  // 窗口矮、内容放不下时照内容的高度排；特别高的窗口（竖屏显示器）最多 1400，不让首屏空出一大片
  return (
    // 自己带底色、单独成一层：星云用滤色叠在星空上，要有不透明的底才叠得对
    <div data-page className="relative isolate overflow-hidden bg-canvas">
      {/* 整块星空铺满首屏（左右到窗口边），到底边渐渐淡出，和下面的页面底色接上 */}
      <StarSky className="absolute inset-0 -z-10 size-full [mask-image:linear-gradient(to_bottom,#000_76%,transparent)]" />
      <section className="wrap grid min-h-[min(calc(100svh-67px),1400px)] content-center items-center gap-10 pt-11 pb-12 desk:min-h-[min(calc(100svh-77px),1400px)] desk:grid-cols-[minmax(0,540px)_minmax(0,1fr)] desk:gap-[52px] desk:pt-12 desk:pb-[84px]">
        <div>
          <p className="flex items-center gap-2.5 text-[12px] font-medium tracking-[0.06em] text-accent">
            <span aria-hidden="true" className="size-[5px] rounded-full bg-accent" />
            {t({ zh: 'Mac 磁盘清理工具', en: 'Disk cleaner for Mac' })}
          </p>
          {/* 中文标题是用户写的两句题词「星风一拂浮尘散，玫瑰深处见清辉」（2026-11-26 定；之前试过「虚室生白」
              「磁盘空间都去哪了？」）：上下两行，手机上字号跟着屏幕宽度缩，保证每句不折行。
              英文不逐字译，取两句的意思各一行 */}
          <h1
            className={`mt-5 whitespace-nowrap desk:mt-[26px] ${
              lang === 'en'
                ? 'text-[40px] leading-[54px] desk:text-[60px] desk:leading-[76px]'
                : 'text-[length:min(44px,10.4vw)] leading-[1.3] desk:text-[60px] desk:leading-[82px]'
            }`}
          >
            {t({ zh: '星风一拂浮尘散，', en: 'The dust clears.' })}
            <br />
            {/* 第二句用星云里的暖色做渐变，和右边的星云呼应；整页其余的强调色都是冷色。
                渐变是「只在字的形状里显示的背景」，背景只铺到这个 span 的盒子为止；行内 span 的盒子高度按第一种字体
                （Newsreader）算，思源宋体的汉字比它高出约 0.12em，顶上那一截就没有颜色，看着像被削掉。
                所以改成 inline-block 并上下各加一点内边距把盒子撑高，再用负外边距抵掉，不影响排版 */}
            <span className="-my-[0.2em] inline-block bg-linear-to-r from-[#ffe9c4] via-[#ffc48d] to-[#ff9d80] bg-clip-text py-[0.2em] text-transparent">{t({ zh: '玫瑰深处见清辉', en: 'The rose glows.' })}</span>
          </h1>
          {/* 导语是用户自己写的（2026-11-26）：一句话把产品讲全，最后一句单独一行。
              第一句很长，用 text-balance 让各行差不多宽，免得最后一行只剩两三个字 */}
          <p className="mt-5 text-[14px] leading-[26px] text-muted desk:mt-6 desk:text-[16px] desk:leading-[28px]">
            <span className="block text-balance">
              {t({
                zh: '把去留决定权交给你的 Mac 清理工具。用空间地图看清「系统数据」，按应用逐项核对扫描结果，为常用工作目录设好容量提醒，卸载软件时本体与数据分开处理；也可通过 MCP 接入 AI 助手，帮你解读占用、拟定清理方案。',
                en: 'A Mac cleaner that leaves every decision to you. Map what’s inside System Data, review scan results app by app, watch working folders against size thresholds, separate apps from their data when uninstalling, or connect an AI assistant over MCP to explain disk usage and draft a cleanup plan.',
              })}
            </span>
            <span className="block">
              {t({ zh: '默认一项不选，清理时默认移到废纸篓。', en: 'By default nothing is selected, and cleaning moves files to the Trash.' })}
            </span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3 desk:mt-7">
            <DownloadButton />
            <ButtonLink href={l.section('features')} variant="secondary">
              {t({ zh: '了解功能', en: 'See features' })}
              <ArrowDownRight aria-hidden="true" className="size-4" strokeWidth={2.2} />
            </ButtonLink>
          </div>
          <p className="mt-4 text-[12px] text-subtle">
            {t({ zh: `免费扫描\u2002·\u2002macOS ${site.minMacOS}+（Apple 芯片与 Intel）\u2002·\u2002已通过 Apple 公证`, en: `Free to scan\u2002·\u2002macOS ${site.minMacOS}+\u2002·\u2002Apple silicon & Intel\u2002·\u2002Notarized by Apple` })}
          </p>
        </div>

        <HeroNebula />
      </section>
    </div>
  )
}

/**
 * 标题只在「名称：」后面和逗号后面折行，窄屏上不会从词中间断开。
 * 「系统数据：一图观全貌，方寸见分明」拆成「系统数据：」和后面的对句：对句一行放得下就排一行，放不下再从逗号处折成两行
 */
function TitleText({ text }: { text: string }) {
  const parts = text.match(/[^：:，,]+[：:，,]?\s*/g) ?? [text]
  const named = parts.length > 1 && /[：:]\s*$/.test(parts[0])
  const rest = named ? parts.slice(1) : parts
  // 英文在标点后面有空格，中文没有
  const gap = (part: string) => (/\s$/.test(part) ? ' ' : '')
  return (
    <>
      {named && <span className="inline-block">{parts[0].trimEnd()}</span>}
      {named && gap(parts[0])}
      <span className="inline-block">
        {rest.map((part, i) => (
          <Fragment key={i}>
            <span className="inline-block">{part.trimEnd()}</span>
            {gap(part)}
          </Fragment>
        ))}
      </span>
    </>
  )
}

/**
 * 一页：大标题 + 介绍 + 内容，内容直接放在页面上（没有外层卡片）。
 * 宽屏上每一页正好一屏，并且参与「滚一下换一页」（data-page）。内容是演示窗口时，窗口的高度由演示自己的 useFitScreen 算；
 * 内容是别的（比如卡片）时传 fill，让内容撑满这一页剩下的高度。
 * 手机上是普通的长页面：页与页之间隔 48px、画一条线
 */
function DemoPage({ id, title, intro, fill, children }: { id: string; title: L; intro?: { zh: ReactNode; en: ReactNode }; fill?: boolean; children: ReactNode }) {
  const { t } = useLang()
  return (
    // 宽屏上每一页至少一屏高（视口高度减 77px 的页头）：内容不满一屏的页（比如 MCP）下面留空，不让下一块露出来。
    // 点链接跳到这一页时和翻页停在同一个位置（顶边紧贴页头；全站的 scroll-padding-top 是 88px，这里抵掉 11px）
    <div
      id={id}
      data-page
      className={`mt-12 first:mt-0 desk:mt-0 desk:min-h-[calc(100svh-77px)] desk:-scroll-mt-[11px] ${fill ? 'desk:flex desk:flex-col desk:pb-3.5' : ''}`}
    >
      {/* 手机上页与页之间用一条线分开；宽屏上是翻页，不需要 */}
      <div className="border-t border-line pt-7 desk:border-t-0 desk:pt-6">
        <h2 className="text-[24px] leading-[34px] desk:text-[32px] desk:leading-[42px]">
          <TitleText text={t(title)} />
        </h2>
        {/* 介绍折成两行时让两行差不多宽 */}
        {intro && <p className="mt-2 text-[13px] leading-[22px] text-muted desk:text-[16px] desk:leading-[26px] desk:text-balance">{t(intro)}</p>}
      </div>
      <div className={`mt-5 desk:mt-6 ${fill ? 'desk:flex desk:flex-1 desk:flex-col' : ''}`}>{children}</div>
    </div>
  )
}

function Features() {
  return (
    <section id="features" className="wrap pb-12 desk:pb-[86px]">
      {/* 系统数据、扫描结果、目录监控、卸载应用、MCP 各是一页。每个演示自己标了「演示数据」 */}
      <DemoPage
        id="system-data"
        title={{ zh: '系统数据：一图观全貌，方寸见分明', en: 'System Data: one map, every detail' }}
        // 介绍是用户写的：先说容量条，再说地图。宽屏上两句各占一行，手机上连着排
        intro={{
          zh: (
            <>
              启动磁盘已用多少、还剩多少，应用支持、沙盒容器、缓存和开发工具各占几何，容量条上一目了然。
              <br className="hidden desk:block" />
              再顺着地图找到大目录，点选色块，看看空间花在了哪里，对应的目录和建议清理量随之变化。
            </>
          ),
          en: (
            <>
              The capacity bar shows at a glance how much of the startup disk is used and how much is left, and how much goes to application support, sandboxed containers, caches, and
              developer tools. <br className="hidden desk:block" />
              Then follow the map to the big folders: click a block to see where the space went, and the folders and the suggested amount update with it.
            </>
          ),
        }}
      >
        <SystemDataDemo />
      </DemoPage>

      <DemoPage
        id="scan"
        title={{ zh: '扫描结果：一览繁芜，去留从容', en: 'Scan Results: all in view, yours to decide' }}
        // 介绍是用户写的（2026-11-26）
        intro={{
          zh: (
            <>
              扫描结果按应用归拢，点开才见每一项的底细：删了会自己回来的缓存，归「建议清理」；删了要付代价的——网站
              {/* 折行别落在「登录」两个字中间 */}
              <span className="whitespace-nowrap">重新登录</span>
              、聊天图片打不开——归「待确认」；不该动的数据库和正在使用的文件，只许「查看」。默认一项未选，去留由你逐项勾。
            </>
          ),
          en: 'Scan results are grouped by app, and opening one shows what each item really is. Caches that come back after you delete them are Suggested. Items that cost you something to delete, such as signing in to websites again or chat photos that no longer open, are To review. Databases that shouldn’t be touched and files in use are View only. Nothing is selected by default, and you decide item by item.',
        }}
      >
        <ScanDemo />
      </DemoPage>

      <DemoPage
        id="folders"
        title={{ zh: '目录监控：常察常用处，盈满早知闻', en: 'Folders: watch working folders, tidy before they fill' }}
        intro={{
          zh: '为视频导出、项目归档或构建产物等常用工作目录单独设置容量阈值，每天自动检查并发送提醒。点开通知直达文件清单，按大小或最久未修改排序勾选，实时对照同一阈值刻度看清移走后的预计占用，再统一移至废纸篓。',
          en: 'Set size thresholds for working folders such as video exports, project archives, or build outputs, with daily checks and alerts. Open a threshold notification straight into its file list, sort by largest or oldest, preview projected usage against the threshold line, and move selected items to the Trash.',
        }}
      >
        <FolderMonitorDemo />
      </DemoPage>

      <DemoPage
        id="uninstall"
        title={{ zh: '卸载应用：挥别旧时客，留白待新程', en: 'Uninstall Apps: part with the old, make room for the new' }}
        intro={{
          zh: '按名称搜索，或筛出 90 天未动过的旧软件。网格标明应用本体大小，点开即可一并清理散落在资源库里的缓存与支持文件；若打算重装或留存配置，也能只移走应用本体，把本地数据原样留下。',
          en: 'Search by name or filter for apps unused for 90 days. The grid shows each app’s bundle size—click one to review and remove its caches and support files together, or uninstall only the app and keep your settings and local data.',
        }}
      >
        <UninstallDemo />
      </DemoPage>

      <DemoPage
        id="mcp"
        title={{ zh: 'MCP 支持：试问方寸事，智能解纷繁', en: 'MCP Support: ask about your disk, let AI untangle it' }}
        intro={{
          zh: (
            <>
              拿不准某个目录能不能动？通过 MCP 接入 Claude Code、Codex 或 Cursor，让 AI 助手读取扫描结果、解释空间去向并拟定清理方案；提供只读、安全、完全三档权限，操作边界由你决定。
              <a href={l.section('pricing')} className="mt-1 block font-bold text-accent hover:underline desk:mt-0 desk:ml-2 desk:inline desk:whitespace-nowrap">
                只读模式免费，查看 Pro 激活方式
                <ArrowRight aria-hidden="true" className="ml-1.5 inline size-4 -translate-y-px" />
              </a>
            </>
          ),
          en: (
            <>
              Unsure whether a folder is safe to remove? Connect Claude Code, Codex, or Cursor over MCP so your AI assistant can inspect scan results, explain what’s using space, and draft a cleanup plan—within Read-only, Safe, or Full permission boundaries you control.
              <a href={l.section('pricing')} className="mt-1 block font-bold text-accent hover:underline desk:mt-0 desk:ml-2 desk:inline desk:whitespace-nowrap">
                Read-only mode is free. See how to activate Pro
                <ArrowRight aria-hidden="true" className="ml-1.5 inline size-4 -translate-y-px" />
              </a>
            </>
          ),
        }}
      >
        <McpDemo />
      </DemoPage>
    </section>
  )
}

/**
 * 上面几页没讲到的四件事（2026-11-26 和用户商量后换的内容；原来的三张卡片讲的是默认不勾选、仅查看、移到废纸篓，
 * 这些已经写进首屏和扫描结果的介绍里了）。宽屏一行两张。每一条都要和应用、用户手册对得上
 */
function Safety() {
  const { t } = useLang()
  const cards = [
    {
      icon: <SquareTerminal aria-hidden="true" className="size-[18px] desk:size-6" />,
      title: { zh: '终端待办', en: 'Terminal Tasks' },
      text: {
        zh: 'pnpm、Docker、Xcode 模拟器等需调用专用命令或管理员权限的项目，MaClean 会生成清晰列出待删路径的终端脚本，由你过目后按回车执行，完成后还可回到应用复查。此类删除不经过废纸篓。',
        en: 'Items such as pnpm, Docker, and Xcode simulators require their own commands or administrator privileges. MaClean generates a Terminal script listing every path to delete—you review it, press Return to run, and verify the result back in the app. These deletions skip the Trash.',
      },
    },
    {
      icon: <BellRing aria-hidden="true" className="size-[18px] desk:size-6" />,
      title: { zh: '空间与目录监控', en: 'Growth & folder monitoring' },
      text: {
        zh: '每天记录全盘占用并监控常用工作目录容量；可用空间低于阈值或工作目录超限时发通知，也可在菜单栏直接看剩余空间。统计与提醒均免费。',
        en: 'Records daily disk usage and tracks working folders against size thresholds. Get notified when free space runs low or a folder exceeds its limit, or check free space in the menu bar—all free.',
      },
    },
    {
      icon: <Lock aria-hidden="true" className="size-[18px] desk:size-6" />,
      title: { zh: '文件不出本机', en: 'Nothing leaves your Mac' },
      text: {
        zh: '扫描、目录监控和统计都在这台 Mac 上完成，结果不上传。申请「完全磁盘访问」，是为了读取微信、文稿等受保护目录。只在激活、校验许可证和检查更新时联网。',
        en: 'Scanning, folder monitoring, and analysis happen on this Mac, and results are never uploaded. Full Disk Access is only used to read protected folders such as WeChat and Documents. The app only goes online for licenses and updates.',
      },
    },
    {
      icon: <Scale aria-hidden="true" className="size-[18px] desk:size-6" />,
      title: { zh: '实际能腾出多少', en: 'What you actually get back' },
      text: {
        zh: '移到废纸篓只是挪了地方，清空后空间才会腾出。若文件与别处共享底层数据，删掉也释放不了那么多，因此「预计释放」会单独标出；本地快照和清理期间的其他写入，也会影响实际可用空间的变化。',
        en: 'Moving files to the Trash only relocates them—space is freed when you empty it. Files that share underlying data won’t free their full size, which is why estimated space freed is shown separately. Local snapshots and other disk writes can also affect the actual free space you get back.',
      },
    },
  ]
  return (
    <section className="wrap pb-12 desk:pb-[90px]">
      {/* 这一块也是一页（用户 2026-11-26 要求占一屏）：四张卡片两行两列，撑满标题下面剩下的高度。
          卡片不另铺底色，和页面背景一样，只靠边框分开（和价格页一致） */}
      <DemoPage id="safety" fill title={{ zh: '清简留余地，细微见用心', en: 'Room to spare, care in the details' }}>
        <ul className="grid gap-2.5 desk:flex-1 desk:grid-cols-2 desk:grid-rows-2 desk:gap-5">
          {cards.map((card) => (
            <li key={card.title.en} className="flex items-start gap-3.5 rounded-2xl border border-line p-3.5 desk:items-center desk:gap-5 desk:rounded-[20px] desk:px-7 desk:py-5 xl:gap-6 xl:px-9 xl:py-6">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent-wash text-accent desk:size-12 desk:rounded-xl xl:size-[52px] xl:rounded-[14px]">{card.icon}</span>
              <div>
                <h3 className="font-sans text-[16px] leading-[26px] font-medium desk:text-[22px] desk:leading-[33px] desk:font-bold xl:text-[24px] xl:leading-[36px]">{t(card.title)}</h3>
                <p className="mt-1 text-[13px] leading-[22px] text-muted desk:mt-2 desk:text-[16px] desk:leading-[28px] xl:text-[17px] xl:leading-[30px]">{t(card.text)}</p>
              </div>
            </li>
          ))}
        </ul>
      </DemoPage>
    </section>
  )
}

/** 怎样激活许可证：手机上竖着排；宽屏上是一条横栏，第一行标题和切换，第二行几步并排、占满整行 */
function Activation() {
  const { t } = useLang()
  const [tab, setTab] = useState<'first' | 'move'>('first')
  const steps: Record<typeof tab, { label: L; text: L }[]> = {
    first: [
      { label: { zh: '购买', en: 'Buy' }, text: { zh: `在官网点「购买 ${site.productName}」，用常用邮箱完成付款。`, en: `Click Buy ${site.productName} on this site and pay with an email address you use.` } },
      { label: { zh: '收信', en: 'Email' }, text: { zh: '在下单邮箱找到许可证密钥，复制完整密钥。', en: 'Find the license key in that inbox and copy the whole key.' } },
      { label: { zh: '激活', en: 'Activate' }, text: { zh: '打开「设置 → 许可证」，点「粘贴」，再点「激活」。', en: 'Open Settings → License, click Paste, then Activate.' } },
    ],
    move: [
      {
        label: { zh: '旧 Mac', en: 'Old Mac' },
        text: { zh: '在「设置 → 许可证」点「在这台 Mac 上停用…」，确认停用以释放名额。', en: 'In Settings → License, click Deactivate on This Mac…, then confirm to free up the license.' },
      },
      { label: { zh: '新 Mac', en: 'New Mac' }, text: { zh: '打开同一设置页，粘贴原来的密钥并激活。', en: 'Open the same settings page, paste the same key and activate.' } },
    ],
  }
  const tabs: { id: typeof tab; label: L }[] = [
    { id: 'first', label: { zh: '首次激活', en: 'First activation' } },
    { id: 'move', label: { zh: '换一台 Mac', en: 'Moving to another Mac' } },
  ]
  return (
    <div className="rounded-2xl border border-line p-3.5 desk:rounded-[20px] desk:px-7 desk:py-3.5">
      <div className="desk:flex desk:items-center desk:gap-5">
        <h3 className="font-sans text-[17px] leading-[27px] font-bold desk:text-[18px] desk:leading-[28px]">{t({ zh: '怎样激活许可证？', en: 'How do I activate a license?' })}</h3>
        <div role="group" className="mt-2.5 flex flex-wrap gap-1.5 desk:mt-0">
          {tabs.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={tab === x.id}
              onClick={() => setTab(x.id)}
              className={`h-10 rounded-lg px-4 text-[13px] transition-colors desk:h-8 desk:px-3.5 desk:text-[14px] ${tab === x.id ? 'bg-ink font-bold text-on-accent' : 'bg-raised text-muted hover:text-ink'}`}
            >
              {t(x.label)}
            </button>
          ))}
        </div>
      </div>
      {/* 宽屏上有几步就分几栏，每一步的说明尽量一行放下，不在右边空出一块 */}
      <ol
        className={`mt-3 space-y-2.5 text-[13px] leading-[21px] desk:mt-3 desk:grid desk:gap-6 desk:space-y-0 desk:text-[14px] desk:leading-[23px] ${
          steps[tab].length === 3 ? 'desk:grid-cols-3' : 'desk:grid-cols-2'
        }`}
      >
        {steps[tab].map((step, i) => (
          <li key={step.label.en} className="grid grid-cols-[60px_minmax(0,1fr)] gap-2.5 desk:block">
            <p className="font-bold text-accent">
              <span className="hidden desk:inline">{i + 1}.{'\u2002'}</span>
              {t(step.label)}
            </p>
            <p className="desk:mt-0.5 desk:text-muted">{t(step.text)}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

/**
 * 价格这一页（2026-11-26 用户让重新设计、占一屏）：左右两张卡片把「免费能做什么」「许可证解锁什么」摆在一起，
 * 下面一条横栏讲怎样激活。两张卡片撑满中间的高度。
 * 免费和收费的分界要和应用一致（见 CLAUDE.md「付费边界」）
 */
function Pricing() {
  const { t } = useLang()
  const buy = purchaseUrl()
  const free: L[] = [
    { zh: '扫描磁盘，按应用查看扫描结果', en: 'Scan your disk and review results app by app' },
    { zh: '系统数据：容量条和占用空间地图', en: 'System Data: the capacity bar and storage map' },
    { zh: '增长监控、目录容量提醒与文件预估', en: 'Growth monitoring, folder alerts, and size estimates' },
    { zh: 'MCP 只读模式：让 AI 助手扫描、分析、拟方案', en: 'MCP read-only mode: AI scan, analysis, and planning' },
  ]
  const pro: L[] = [
    { zh: '执行清理与目录整理：默认移至废纸篓，可退出应用', en: 'Clean items & monitored folders (Trash by default)' },
    { zh: '卸载应用：连同关联数据清理，或保留应用数据', en: 'Uninstall apps with related data, or keep app data' },
    { zh: '生成终端脚本：交接需专用命令或管理员权限项', en: 'Generate Terminal scripts for command-line cleanups' },
    { zh: 'MCP 安全与完全模式：允许 AI 助手执行受控清理', en: 'MCP Safe and Full modes for AI-assisted cleanup' },
  ]
  // 卡片不另铺底色，和页面背景一样，只靠边框分开（用户 2026-11-26 要求）
  const card = 'flex flex-col rounded-2xl border p-3.5 desk:rounded-[20px] desk:px-8 desk:py-5'
  const list = (items: L[]) => (
    <ul className="mt-3 space-y-2 text-[13px] leading-[22px] desk:mt-3 desk:space-y-2 desk:text-[16px] desk:leading-[26px]">
      {items.map((item) => (
        <li key={item.en} className="flex gap-2.5">
          <Check aria-hidden="true" className="mt-[5px] size-3.5 shrink-0 text-good desk:mt-1.5 desk:size-4" strokeWidth={2.4} />
          {/* 折行时别在最后一行只剩一个字 */}
          <span className="text-pretty">{t(item)}</span>
        </li>
      ))}
    </ul>
  )
  return (
    <section className="wrap pb-12 desk:pb-[83px]">
      <DemoPage
        id="pricing"
        fill
        title={{ zh: '先识繁芜处，再得一身轻', en: 'First see the clutter, then travel light' }}
        // 介绍是用户写的（2026-11-26）：宽屏上两句各占一行
        intro={{
          zh: (
            <>
              免费扫描磁盘、查看空间占用，也可通过 MCP 连接 AI 助手，读懂结果、梳理建议。
              <br className="hidden desk:block" />
              需要清理、卸载应用或生成终端脚本时，再选择 {site.productName}，一次买断，按需升级。
            </>
          ),
          en: (
            <>
              Scan your disk and see what’s using space for free. You can also connect an AI assistant over MCP to make sense of the results and get suggestions.{' '}
              <br className="hidden desk:block" />
              When you need to clean, uninstall apps, or generate Terminal scripts, choose {site.productName}: a one-time purchase, only when you need it.
            </>
          ),
        }}
      >
        <div className="grid gap-2.5 desk:flex-1 desk:grid-cols-2 desk:gap-5">
          <div className={`${card} border-line`}>
            <p className="text-[16px] font-semibold text-muted desk:text-[18px]">{t({ zh: '不需要许可证', en: 'No license needed' })}</p>
            <p className="mt-2 text-[38px] leading-[43px] font-bold tracking-[-0.01em] desk:mt-1.5 desk:text-[42px] desk:leading-[48px]">{t({ zh: '免费', en: 'Free' })}</p>
            {list(free)}
            <div className="mt-4 desk:mt-auto desk:pt-4">
              <ButtonLink href={site.downloadUrl || null} download disabledLabel={t(comingSoon)}>
                {t({ zh: `下载 ${site.name}`, en: `Download ${site.name}` })}
                <ArrowDown aria-hidden="true" className="size-4" strokeWidth={2.2} />
              </ButtonLink>
            </div>
          </div>

          <div className={`${card} border-accent/45`}>
            <p className="text-[16px] font-semibold text-accent desk:text-[18px]">{site.productName}</p>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-3 desk:mt-1.5">
              <span className="text-[38px] leading-[43px] font-bold tracking-[-0.03em] desk:text-[42px] desk:leading-[48px]">{t(site.price)}</span>
              <span className="text-[13px] whitespace-nowrap text-muted desk:text-[14px]">{t({ zh: '一次买断', en: 'one-time purchase' })}</span>
            </p>
            <p className="mt-3 text-[13px] text-muted desk:text-[15px]">{t({ zh: '包含免费版全部功能，并解锁：', en: 'Everything in Free, plus:' })}</p>
            <div className="-mt-1.5 desk:-mt-1">{list(pro)}</div>
            {/* 按钮和两句说明排在一行，放不下时说明折到下面 */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5 desk:mt-auto desk:pt-4">
              <ButtonLink href={buy} external disabledLabel={t({ zh: '即将开放购买', en: 'Purchasing opens soon' })}>
                {t({ zh: `购买 ${site.productName}`, en: `Buy ${site.productName}` })}
                <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2.2} />
              </ButtonLink>
              <p className="text-[12px] leading-5 text-subtle desk:text-[13px] desk:leading-[21px]">
                {t({ zh: `每份许可证可激活 ${macs.zh} Mac`, en: `Each license activates ${macs.en}` })}
                <br />
                {t({ zh: `购买后 ${site.refundDays} 天内可申请全额退款`, en: `Full refund within ${site.refundDays} days of purchase` })}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-2.5 desk:mt-4">
          <Activation />
        </div>
      </DemoPage>
    </section>
  )
}

function Faq() {
  const { t } = useLang()
  // 手机上是折叠列表，可以同时展开几个；宽屏上一次只看一个问题的答案
  const [open, setOpen] = useState<Set<number>>(new Set([0]))
  const [current, setCurrent] = useState(0)
  const more = (href: string, label: L) => (
    <a href={href} className="text-accent underline decoration-1 underline-offset-4">
      {t(label)}
    </a>
  )
  const items: { q: L; a: L<ReactNode> }[] = [
    {
      q: { zh: '「系统数据」里装了什么？', en: 'What’s inside System Data?' },
      a: {
        zh: '它是 macOS 对多种磁盘占用的统称。MaClean 把可识别的应用支持文件、沙盒容器、缓存和开发工具目录分开统计。点地图色块能看到具体目录。',
        en: 'It’s the name macOS gives to many kinds of disk usage. MaClean counts the parts it can identify separately: application support files, sandbox containers, caches and developer tool folders. Click a block on the map to see the actual folders.',
      },
    },
    {
      q: { zh: '会误删我想保留的文件吗？', en: 'Could it delete files I want to keep?' },
      a: {
        zh: '扫描只读，起初一项都没勾。建议项也由你选择，待确认的要逐项勾，「仅查看」的项目无法勾选。缓存可能重建，聊天媒体等个人内容要看清用途再选。',
        en: 'Scanning is read-only and nothing is selected to start. You choose even Suggested items, To review items are selected one at a time, and View only items can’t be selected. Caches can be rebuilt; for personal content such as chat media, check what it is before selecting it.',
      },
    },
    {
      q: { zh: '占用、预计释放和实际腾出的空间有何区别？', en: 'How do size, estimated freed and actual freed space differ?' },
      a: {
        zh: '「占用」是文件本身的体积；「预计释放」扣除了与其他文件共享底层数据、删了也腾不出来的部分。清理默认移到废纸篓，清空后才算「实际腾出」，且可能受本地快照或同期磁盘写入影响；缓存再次生成后也会重新占空间。',
        en: 'Size is the total footprint of the files; estimated freed subtracts shared underlying data that won’t be reclaimed when deleted. By default files move to the Trash, so space is only actually freed after you empty it—and local snapshots or concurrent disk writes can affect the net gain. Rebuilt caches will take up space again.',
      },
    },
    {
      q: { zh: '扫描结果会上传吗？', en: 'Are scan results uploaded?' },
      a: {
        zh: <>扫描和统计在本机完成。激活、校验许可证和检查更新会联网。若主动接入第三方 AI 助手，它读到的路径与文件信息可能发送给对应服务。详见{more(l.privacy, { zh: '隐私政策', en: 'Privacy Policy' })}。</>,
        en: (
          <>
            Scanning and analysis happen on your Mac. Activating or verifying a license and checking for updates use the network. If you connect a third-party AI assistant, the paths and file
            information it reads may be sent to that service. See the {more(l.privacy, { zh: '隐私政策', en: 'Privacy Policy' })}.
          </>
        ),
      },
    },
    {
      q: { zh: '需要开启完全磁盘访问吗？', en: 'Do I need to turn on Full Disk Access?' },
      a: {
        zh: '扫描可从当前可访问的目录开始。部分受保护目录需要完全磁盘访问权限，缺少权限时，MaClean 会提示你到系统设置开启。',
        en: 'Scanning can start with the folders that are already accessible. Some protected folders need Full Disk Access; when it’s missing, MaClean points you to System Settings to turn it on.',
      },
    },
    {
      q: { zh: '终端待办怎么用？', en: 'How do Terminal Tasks work?' },
      a: {
        zh: '需要手动处理的项目可以生成终端脚本。先查看内容，自行执行，再回到「终端待办」复查。',
        en: 'Items you have to handle yourself can be written into a Terminal script. Review it, run it yourself, then come back to Terminal Tasks to verify.',
      },
    },
    {
      q: { zh: 'AI 助手怎么接入？', en: 'How do I connect an AI assistant?' },
      a: {
        zh: '在「设置 → AI 助手」选好客户端和权限，把配置复制到对应的客户端。只读模式免费，适合先让助手解释占用。',
        en: 'In Settings → AI Assistants, pick your client and permission, then copy the configuration into that client. Read-only mode is free and is a good way to have the assistant explain what’s using space first.',
      },
    },
    {
      q: { zh: '支持哪些 macOS 版本？', en: 'Which macOS versions are supported?' },
      a: {
        zh: `${site.name} ${site.version} 支持 macOS ${site.minMacOS} 及以上版本，原生支持 Apple 芯片与 Intel Mac（通用安装包）。`,
        en: `${site.name} ${site.version} supports macOS ${site.minMacOS} and later, with native support for both Apple silicon and Intel Macs (Universal binary).`,
      },
    },
    {
      q: { zh: '怎么更新到新版本？', en: 'How do I update to a new version?' },
      a: {
        zh: 'MaClean 每天自动检查一次，有新版本会在应用里提示。也可以在菜单里点「检查更新…」，或从官网下载新版。',
        en: 'MaClean checks once a day and tells you in the app when a new version is available. You can also choose Check for Updates… from the menu, or download the new version from this site.',
      },
    },
    {
      q: { zh: '可以退款吗？', en: 'Can I get a refund?' },
      a: {
        zh: <>购买后 {site.refundDays} 天内可按{more(l.refund, { zh: '退款政策', en: 'Refund Policy' })}申请全额退款，申请时附上下单邮箱或订单号。</>,
        en: (
          <>
            Within {site.refundDays} days of purchase you can request a full refund under the {more(l.refund, { zh: '退款政策', en: 'Refund Policy' })}. Include the email you ordered
            with or the order number.
          </>
        ),
      },
    },
  ]
  const toggle = (i: number) => {
    const next = new Set(open)
    if (next.has(i)) next.delete(i)
    else next.add(i)
    setOpen(next)
  }

  return (
    <section className="wrap pb-12 desk:pb-[86px]">
      {/* 常见问题也是一页（用户 2026-11-26 要求占一屏）。十个问题全展开放不进一屏，所以宽屏上改成左边问题、右边答案：
          左边十行平分这一页的高度，点哪个右边就显示哪个的答案，高度始终不变。手机上还是原来的折叠列表 */}
      <DemoPage
        id="faq"
        fill
        title={{ zh: '常见问题', en: 'FAQ' }}
        intro={{
          zh: (
            <>
              具体怎么操作，见{more(l.guide, { zh: '用户手册', en: 'User Guide' })}。
            </>
          ),
          en: <>For step-by-step instructions, see the {more(l.guide, { zh: '用户手册', en: 'User Guide' })}.</>,
        }}
      >
        <div className="hidden desk:grid desk:flex-1 desk:grid-cols-[minmax(0,470px)_minmax(0,1fr)] desk:gap-5">
          <ul className="flex flex-col gap-1.5">
            {items.map((item, i) => (
              <li key={item.q.en} className="flex min-h-10 flex-1">
                <button
                  type="button"
                  aria-pressed={i === current}
                  aria-controls="faq-answer"
                  onClick={() => setCurrent(i)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-4 text-left text-[16px] leading-[22px] transition-colors ${
                    i === current ? 'bg-ink font-bold text-on-accent' : 'font-medium text-muted hover:bg-raised hover:text-ink'
                  }`}
                >
                  {t(item.q)}
                  <ArrowRight aria-hidden="true" className={`size-4 shrink-0 ${i === current ? '' : 'opacity-0'}`} />
                </button>
              </li>
            ))}
          </ul>
          <div id="faq-answer" aria-live="polite" className="flex flex-col justify-center rounded-[20px] border border-line px-10 py-8 xl:px-14">
            <p className="font-mono text-[13px] text-subtle">
              {String(current + 1).padStart(2, '0')} / {items.length}
            </p>
            <h3 className="mt-3 font-sans text-[26px] leading-[38px] font-bold">{t(items[current].q)}</h3>
            <p className="mt-4 text-[17px] leading-[31px] text-muted">{t(items[current].a)}</p>
          </div>
        </div>

        <ul className="desk:hidden">
          {items.map((item, i) => {
            const on = open.has(i)
            return (
              <li key={item.q.en} className="border-b border-line">
                <h3 className="font-sans">
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => toggle(i)}
                    className="flex w-full items-center justify-between gap-4 px-0.5 py-3.5 text-left text-[15px] leading-[23px] font-bold"
                  >
                    {t(item.q)}
                    <ChevronDown aria-hidden="true" className={`size-[18px] shrink-0 text-muted transition-transform ${on ? 'rotate-180' : ''}`} />
                  </button>
                </h3>
                {on && <p className="pb-4 text-[14px] leading-[21px] text-muted">{t(item.a)}</p>}
              </li>
            )
          })}
        </ul>
      </DemoPage>
    </section>
  )
}

function Download() {
  const { t } = useLang()
  return (
    // 最后一页（用户 2026-11-26 定的）：占一屏；没有卡片底色和应用图标；背景是和首屏一样的星空，标题上方是会动的玫瑰星云，
    // 首尾呼应。内容放在这一屏正中，略微偏上。这一页不用 DemoPage（那是标题在左上角的版式），自己带 data-page 接进翻页；
    // 翻过它就是页脚，普通滚动。
    // 外面这层左右铺到窗口边，自己带底色并单独成一层：星云用滤色叠在星空上，要有不透明的底才叠得对。
    // 手机上和上一块之间用一条线分开
    <div id="download" data-page className="relative isolate overflow-hidden border-t border-line bg-canvas desk:-scroll-mt-[11px] desk:border-t-0">
      {/* 星空上下两头渐隐，和上一页、页脚接上 */}
      <StarSky className="absolute inset-0 -z-10 size-full [mask-image:linear-gradient(to_bottom,transparent,#000_18%,#000_82%,transparent)]" />
      <section className="wrap flex flex-col items-center justify-center py-12 text-center desk:min-h-[calc(100svh-77px)] desk:pt-0 desk:pb-[6vh]">
        {/* 星云的图比它占的位置大一圈（四周是渐隐的），下面留出这一圈的距离 */}
        <HeroNebula className="mb-7 max-w-[250px] desk:mb-12 desk:max-w-[400px]" />
        <h2 className="text-[30px] leading-[40px] desk:text-[52px] desk:leading-[68px]">{t({ zh: '给 Mac 留一点余地', en: 'Give your Mac some room' })}</h2>
        <DownloadButton className="mt-5 desk:mt-9" />
        <p className="mt-4 text-[11px] text-subtle desk:mt-5 desk:text-[13px]">
          {t({ zh: `${site.name} ${site.version}\u2002·\u2002macOS ${site.minMacOS} 或更新版本\u2002·\u2002Apple 芯片与 Intel 通用`, en: `${site.name} ${site.version}\u2002·\u2002macOS ${site.minMacOS} or later\u2002·\u2002Apple silicon & Intel` })}
        </p>
      </section>
    </div>
  )
}
