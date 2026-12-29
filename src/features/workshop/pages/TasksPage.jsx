import { useState } from 'react'
import { useOutletContext } from 'react-router'
import { CalendarDays, Check, Clock3, Play, Plus, CircleCheck } from 'lucide-react'
import Modal from '@/features/workshop/components/Modal'
import StatusBadge from '@/features/workshop/components/StatusBadge'
import '@/features/workshop/components/assignments-workspace.css'

export default function TasksPage() {
  const { tasks, setTasks, projects, notify } = useOutletContext()
  const [creating, setCreating] = useState(false)
  function assign(event) { event.preventDefault(); const form = event.currentTarget; if (form.elements.end.value <= form.elements.start.value) { form.elements.end.setCustomValidity('Giờ kết thúc phải sau giờ bắt đầu.'); form.elements.end.reportValidity(); return } const data = new FormData(form); const person = String(data.get('person')); if (!String(data.get('title')).trim()) return; setTasks(previous => [...previous, { id: Date.now(), title: String(data.get('title')).trim(), project: data.get('project'), person, initials: person.split(' ').slice(-2).map(word => word[0]).join(''), time: `${data.get('start')} – ${data.get('end')}`, kind: 'Công việc mới', state: 'Chưa bắt đầu' }]); setCreating(false); notify('Đã thêm công việc mẫu. Chưa gửi phân công hoặc thông báo thật.') }
  function update(id, state) { setTasks(previous => previous.map(task => task.id === id ? { ...task, state } : task)); notify(`Công việc mẫu: ${state.toLowerCase()}.`) }
  const people = [...new Set(tasks.map(task => task.person))]
  const states = ['Chưa bắt đầu', 'Đang làm', 'Hoàn tất']
  function advanceTask(task) {
    update(task.id, task.state === 'Đang làm' ? 'Hoàn tất' : 'Đang làm')
    if (task.state === 'Đang làm') requestAnimationFrame(() => document.getElementById(`assignment-${task.id}`)?.focus())
  }
  return <div className="assignments-workspace">
    <header className="assignments-heading"><div><h1>Phân công công việc</h1><p>Đúng người, đúng việc. Cùng giữ nhịp cho cả xưởng.</p></div><button className="primary-button" onClick={() => setCreating(true)}><Plus size={16} aria-hidden="true" />Giao công việc</button></header>
    <div className="assignments-day"><div><CalendarDays size={18} aria-hidden="true" /><strong>Thứ Năm, 14/01/2027</strong><span>Lịch mẫu</span></div><p>{tasks.length} công việc<span>·</span>{people.length} nhân sự được phân công</p></div>
    <section className="assignments-register" aria-labelledby="assignment-register-title">
      <div className="assignments-register-heading"><div><h2 id="assignment-register-title">Công việc theo từng thợ</h2><p>Mỗi người có thể nhận nhiều việc. Trạng thái được theo dõi riêng cho từng công việc.</p></div><ul className="assignment-state-summary" aria-label="Tổng hợp trạng thái">{states.map((state, index) => <li key={state}><i className={`assignment-state-dot assignment-state-${index}`} aria-hidden="true" />{state}<strong>{tasks.filter(task => task.state === state).length}</strong></li>)}</ul></div>
      <p className="sr-only" role="status">{tasks.filter(task => task.state === 'Chưa bắt đầu').length} việc chưa bắt đầu, {tasks.filter(task => task.state === 'Đang làm').length} việc đang làm, {tasks.filter(task => task.state === 'Hoàn tất').length} việc hoàn tất.</p>
      <div className="assignments-roster">{people.map((person, index) => {
        const assigned = tasks.filter(task => task.person === person)
        return <section className="assignment-person-group" aria-labelledby={`assignment-person-${index}`} key={person}>
          <header className="assignment-person"><span className="assignment-initials" aria-hidden="true">{assigned[0].initials}</span><div><h3 id={`assignment-person-${index}`}>{person}</h3><p>{assigned.length} công việc<span>·</span>{assigned.filter(task => task.state === 'Hoàn tất').length} hoàn tất</p></div></header>
          <ul className="assignment-items">{assigned.map(task => <li key={task.id}><article className={`assignment-row ${task.state === 'Hoàn tất' ? 'assignment-finished' : ''}`} id={`assignment-${task.id}`} tabIndex={-1} aria-label={`${task.title} · ${task.state}`}>
            <div className="assignment-task-content"><h4>{task.title}</h4><p>{task.project}</p><span>{task.kind}</span></div>
            <span className="assignment-time"><Clock3 size={14} aria-hidden="true" />{task.time}</span>
            <div className="assignment-task-state"><StatusBadge tone={task.state === 'Hoàn tất' ? 'success' : task.state === 'Đang làm' ? 'info' : 'neutral'}>{task.state}</StatusBadge></div>
            <div className="assignment-task-action">{task.state !== 'Hoàn tất' ? <button className="secondary-button" onClick={() => advanceTask(task)} aria-label={`${task.state === 'Đang làm' ? 'Hoàn tất' : 'Bắt đầu'} ${task.title}`}>{task.state === 'Đang làm' ? <Check size={15} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}{task.state === 'Đang làm' ? 'Xong' : 'Bắt đầu'}</button> : <span className="assignment-complete-label"><CircleCheck size={16} aria-hidden="true" />Đã xong</span>}</div>
          </article></li>)}</ul>
        </section>
      })}</div>
      {!tasks.length && <p className="assignments-empty">Chưa có công việc mẫu. Chọn Giao công việc để thêm phân công.</p>}
      <p className="assignments-boundary">Phân công minh họa. Chưa kiểm tra kỹ năng, trùng lịch hoặc gửi thông báo thật.</p>
    </section>
    {creating && <Modal title="Giao công việc mẫu" onClose={() => setCreating(false)}><form className="form-stack" onSubmit={assign}><label>Công việc<input name="title" required placeholder="Nội dung công việc" maxLength={120} /></label><label>Dự án<select name="project">{projects.map(p => <option key={p.id}>{p.name}</option>)}</select></label><label>Nhân sự<select name="person">{[...new Set(tasks.map(t => t.person))].map(person => <option key={person}>{person}</option>)}</select></label><div className="form-grid"><label>Bắt đầu<input name="start" type="time" defaultValue="08:00" required onChange={e => e.currentTarget.form.elements.end.setCustomValidity('')} /></label><label>Kết thúc<input name="end" type="time" defaultValue="11:00" required onChange={event => { const start = event.currentTarget.form.elements.start.value; event.currentTarget.setCustomValidity(event.target.value <= start ? 'Giờ kết thúc phải sau giờ bắt đầu.' : '') }} /></label></div><p className="info-note">Phân công minh họa. Kiểm tra kỹ năng, trùng lịch và phê duyệt sẽ được tích hợp theo nghiệp vụ.</p><div className="form-actions"><button type="button" className="secondary-button" onClick={() => setCreating(false)}>Hủy</button><button className="primary-button">Giao việc mẫu</button></div></form></Modal>}
  </div>
}
