import { mountPage } from '../components/PageShell'
import { Guide } from '../pages/Guide'

mountPage({
  depth: 1,
  title: { zh: '用户手册 | MaClean', en: 'User Guide | MaClean' },
  description: {
    zh: 'MaClean 使用手册：从授予完全磁盘访问、扫描核对、系统数据解读、目录监控、应用卸载到终端待办与 MCP 接入的完整步骤说明。',
    en: 'MaClean User Guide: step-by-step instructions from granting Full Disk Access, scanning and reviewing, reading System Data, Folder Monitor, uninstalling apps, to Terminal Tasks and MCP.',
  },
  children: <Guide />,
})
