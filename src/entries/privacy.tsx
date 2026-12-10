import { mountPage } from '../components/PageShell'
import { privacy } from '../content/legal'
import { Legal } from '../pages/Legal'

mountPage({
  depth: 1,
  title: { zh: '隐私政策 | MaClean', en: 'Privacy Policy | MaClean' },
  description: {
    zh: 'MaClean 隐私政策：扫描、目录监控与统计均在你的 Mac 本地完成，不上传文件与扫描结果；说明许可证校验、自动更新与 AI 助手接入的数据边界。',
    en: 'MaClean Privacy Policy: scanning, folder monitoring, and analysis run locally on your Mac without uploading files or results; details on license checks, updates, and AI assistant boundaries.',
  },
  children: <Legal doc={privacy} current="privacy" />,
})
