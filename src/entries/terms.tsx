import { mountPage } from '../components/PageShell'
import { terms } from '../content/legal'
import { Legal } from '../pages/Legal'

mountPage({
  depth: 1,
  title: { zh: '服务条款 | MaClean', en: 'Terms of Service | MaClean' },
  description: {
    zh: 'MaClean 服务条款：说明免费与 Pro 许可证使用范围、一次性买断授权规则、清理操作责任边界与 AI 助手接入条款。',
    en: 'MaClean Terms of Service: free vs. Pro license scope, one-time purchase licensing rules, cleanup responsibility, and AI assistant integration terms.',
  },
  children: <Legal doc={terms} current="terms" />,
})
