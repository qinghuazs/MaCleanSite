import { mountPage } from '../components/PageShell'
import { Home } from '../pages/Home'

mountPage({
  depth: 0,
  title: { zh: 'MaClean：Mac 磁盘清理工具', en: 'MaClean: Disk Cleaner for Mac' },
  description: {
    zh: 'MaClean 是一款 macOS 磁盘清理工具：用空间地图看清「系统数据」，按应用逐项核对扫描结果，卸载软件时本体与数据分开处理，监控工作目录容量，并支持通过 MCP 接入 AI 助手。免费扫描，默认移至废纸篓。',
    en: 'MaClean is a Mac disk cleaner: map System Data, review scan results app by app, separate apps from their data when uninstalling, monitor working folder usage, and connect AI assistants over MCP. Free to scan, moves to Trash by default.',
  },
  children: <Home />,
})
