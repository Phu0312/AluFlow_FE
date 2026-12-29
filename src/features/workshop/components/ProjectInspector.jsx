import { useId } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Check, Clock3, MapPin, CircleAlert } from 'lucide-react'
import DoorDrawing from '@/features/workshop/components/DoorDrawing'

export default function ProjectInspector({ project, tasks, onOpenRecord, embedded = false }) {
  const headingId = useId()
  const relatedTasks = tasks.filter(task => task.project === project.name)
  const progress = Math.round(project.done / project.doors * 100)
  const needsAttention = project.status === 'Cần chú ý'
  return <section className={`project-inspector ${embedded ? 'inspector-embedded' : ''}`} aria-labelledby={headingId}>
    <div className="inspector-caption">Dự án đang chọn</div>
    <h2 id={headingId}>{project.name}</h2>
    <p className="inspector-code">{project.id}</p>
    <div className="inspector-drawing"><DoorDrawing variant={embedded ? 902 : 901} /><span>Minh họa cấu hình cửa</span></div>
    <p className={`inspector-status ${needsAttention ? 'attention' : ''}`}>
      {needsAttention ? <CircleAlert size={14} aria-hidden="true" /> : <Check size={14} aria-hidden="true" />}{project.status}
    </p>
    <dl className="inspector-facts">
      <div><dt>Khách hàng</dt><dd>{project.customer}</dd></div>
      <div><dt>Công đoạn</dt><dd>{project.stage}</dd></div>
      <div><dt>Bàn giao</dt><dd>{project.due}</dd></div>
      <div><dt>Tổng số cửa</dt><dd>{project.doors} bộ</dd></div>
    </dl>
    <div className="inspector-progress"><span>Hoàn thành</span><strong>{project.done} / {project.doors} bộ</strong></div>
    <progress max={project.doors} value={project.done} aria-label={`Tiến độ ${project.name}: ${progress}%`} />
    <div className="inspector-address"><MapPin size={14} aria-hidden="true" /><span>{project.address}</span></div>
    <button className="secondary-button inspector-record" onClick={() => onOpenRecord(project)}>Mở hồ sơ dự án<ArrowRight size={15} aria-hidden="true" /></button>
    <section className="inspector-tasks" aria-label="Công việc của dự án đang chọn">
      <h3>Công việc liên quan</h3>
      {relatedTasks.length ? relatedTasks.map(task => <Link to="/tasks" className="inspector-task" key={task.id}>
        <Clock3 size={14} aria-hidden="true" /><span><strong>{task.title}</strong><small>{task.time}</small><small>{task.person} · {task.state}</small></span>
      </Link>) : <p className="inspector-empty">Chưa có công việc mẫu được giao cho dự án này.</p>}
      <Link to="/tasks" className="inspector-task-link">Xem lịch phân công<ArrowRight size={14} aria-hidden="true" /></Link>
    </section>
  </section>
}
