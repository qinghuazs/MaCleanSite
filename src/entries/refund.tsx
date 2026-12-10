import { mountPage } from '../components/PageShell'
import { refund } from '../content/legal'
import { Legal } from '../pages/Legal'

mountPage({
  depth: 1,
  title: { zh: '退款政策 | MaClean', en: 'Refund Policy | MaClean' },
  description: {
    zh: 'MaClean 退款政策：购买后 3 天内无理由全额退款，说明申请方式、到账时间及退款后许可证处理。',
    en: 'MaClean Refund Policy: full refund within 3 days of purchase with no questions asked, how to apply, processing times, and license deactivation after a refund.',
  },
  children: <Legal doc={refund} current="refund" />,
})
