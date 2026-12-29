import { ChevronRight } from 'lucide-react'

export default function DashboardProjectList({ projects, selectedId, onSelect, controlsRef }) {
  function navigateRows(event, index) {
    let next
    if (event.key === 'ArrowDown') next = Math.min(index + 1, projects.length - 1)
    else if (event.key === 'ArrowUp') next = Math.max(index - 1, 0)
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = projects.length - 1
    else return
    event.preventDefault()
    controlsRef.current[next]?.focus()
    onSelect(projects[next], { keyboardNavigation: true })
  }
  return <div className="dashboard-table-scroll"><table className="dashboard-project-table">
    <caption className="sr-only">Dự án mẫu. Chọn tên dự án để cập nhật inspector. Phím mũi tên lên, xuống để chuyển dự án.</caption>
    <thead><tr><th scope="col">Dự án</th><th scope="col" className="project-stage-cell">Công đoạn</th><th scope="col">Hoàn thành</th><th scope="col" className="project-due-cell">Bàn giao</th><th scope="col"><span className="sr-only">Chi tiết</span></th></tr></thead>
    <tbody>{projects.map((project, index) => <tr key={project.id} className={selectedId === project.id ? 'is-selected' : ''}>
      <th scope="row"><button
        ref={element => { controlsRef.current[index] = element }}
        className="dashboard-project-select" aria-pressed={selectedId === project.id}
        aria-label={`Chọn dự án ${project.name}`} onClick={() => onSelect(project)} onKeyDown={event => navigateRows(event, index)}
      ><strong>{project.name}</strong><small>{project.customer}</small></button></th>
      <td className="project-stage-cell"><span className="project-stage"><i className={`stage-dot ${project.status === 'Cần chú ý' ? 'attention' : project.done === project.doors ? 'complete' : ''}`} aria-hidden="true" />{project.stage}</span></td>
      <td className="project-completion"><span><strong>{project.done}</strong><span> / {project.doors}</span><span className="sr-only"> bộ cửa</span></span><progress value={project.done} max={project.doors} aria-label={`Hoàn thành ${project.name}`} /></td>
      <td className="project-due-cell">{project.due.slice(0, 5)}</td>
      <td className="project-detail-cell"><button className="icon-button" aria-label={`Chi tiết dự án ${project.name}`} onClick={() => onSelect(project, { openDetails: true })}><ChevronRight size={15} aria-hidden="true" /></button></td>
    </tr>)}</tbody>
  </table>{!projects.length && <div className="dashboard-empty"><strong>Không có dự án cần chú ý.</strong><p>Chuyển sang “Tất cả” để xem các công trình đang theo dõi.</p></div>}</div>
}
