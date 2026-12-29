import { Check } from 'lucide-react'
import { projectStages } from '@/features/workshop/utils/demo-data'

const steps = [
  { stage: 'Đã lên sơ đồ cắt', label: 'Kế hoạch cắt' },
  { stage: 'Đang cắt', label: 'Cắt nhôm' },
  { stage: 'Đang lắp khung', label: 'Lắp khung' },
  { stage: 'Đang lắp kính', label: 'Lắp kính' },
  { stage: 'Sẵn sàng', label: 'Sẵn sàng' },
]

export default function ProductionProgress({ stage }) {
  const current = projectStages.indexOf(stage)
  return <ol className="fabrication-stages" aria-label={`Công đoạn hiện tại: ${stage}`}>
    {steps.map((step, index) => {
      const position = projectStages.indexOf(step.stage)
      const reached = position < current
      const active = position === current
      return <li key={step.stage} className={`${reached ? 'stage-reached' : ''} ${active ? 'stage-current' : ''}`} aria-current={active ? 'step' : undefined}>
        <span className="fabrication-step-symbol" aria-hidden="true">{reached ? <Check size={13} /> : index + 1}</span>
        <span><strong>{step.label}</strong><small>{active ? 'Hiện tại' : reached ? 'Trước công đoạn hiện tại' : 'Tiếp theo'}</small></span>
      </li>
    })}
  </ol>
}
