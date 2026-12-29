import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import StatusBadge from '@/features/workshop/components/StatusBadge'

export default function ProjectTable({ projects, onSelect, onInspect, selectedId }) {
  const buttons = useRef([])
  function moveSelection(event, index) {
    let next
    if (event.key === 'ArrowDown') next = Math.min(index + 1, projects.length - 1)
    else if (event.key === 'ArrowUp') next = Math.max(index - 1, 0)
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = projects.length - 1
    else return
    event.preventDefault()
    buttons.current[next]?.focus()
    onInspect?.(projects[next], { keyboard: true })
  }
  return <div className="project-register-scroll"><table className="project-register-table">
    <caption className="sr-only">Danh sách dự án minh họa. Chọn dự án để xem inspector, hoặc mở hồ sơ bằng nút chi tiết.</caption>
    <thead><tr><th scope="col">Dự án / Khách hàng</th><th scope="col" className="register-stage">Công đoạn</th><th scope="col">Hoàn thành</th><th scope="col" className="register-status">Trạng thái</th><th scope="col" className="register-due">Bàn giao</th><th scope="col"><span className="sr-only">Hồ sơ</span></th></tr></thead>
    <tbody>{projects.map((project, index) => <tr key={project.id} className={selectedId === project.id ? 'is-selected' : ''}>
      <th scope="row"><button ref={node => { buttons.current[index] = node }} className="register-project-button" aria-label={`Chọn ${project.name}`} aria-pressed={selectedId === project.id} onClick={() => (onInspect || onSelect)(project)} onKeyDown={event => moveSelection(event, index)}><strong>{project.name}</strong><small>{project.id} · {project.customer}</small></button></th>
      <td className="register-stage">{project.stage}</td>
      <td className="register-completion"><span><strong>{project.done}</strong><span> / {project.doors}</span><span className="sr-only"> bộ cửa</span></span><progress max={project.doors} value={project.done} aria-label={`Tiến độ ${project.name}`} /></td>
      <td className="register-status"><StatusBadge>{project.status}</StatusBadge></td>
      <td className="register-due">{project.due.slice(0, 5)}<small>{project.due.slice(6)}</small></td>
      <td className="register-record"><button className="icon-button" aria-label={`Mở hồ sơ ${project.name}`} onClick={() => onSelect(project)}><ArrowUpRight size={16} aria-hidden="true" /></button></td>
    </tr>)}</tbody>
  </table></div>
}
