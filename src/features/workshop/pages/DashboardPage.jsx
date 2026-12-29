import { useRef, useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import { ArrowRight, ChevronRight, ClipboardList, Package, ShieldCheck, Clock3, SlidersHorizontal } from 'lucide-react'
import DashboardProjectList from '@/features/workshop/components/DashboardProjectList'
import ProjectInspector from '@/features/workshop/components/ProjectInspector'
import ProductionTrend from '@/features/workshop/components/ProductionTrend'
import Modal from '@/features/workshop/components/Modal'
import '@/features/workshop/components/dashboard.css'

export default function DashboardPage() {
  const { projects, tasks, materials, showProject, inspectedProjectId, setInspectedProjectId } = useOutletContext()
  const [filter, setFilter] = useState('all')
  const [inspectorOpen, setInspectorOpen] = useState(false)
  const controlsRef = useRef([])
  const selected = projects.find(project => project.id === inspectedProjectId) || projects[0]
  const shortages = materials.filter(item => item.stock < item.min)
  const pendingTasks = tasks.filter(task => task.state !== 'Hoàn tất')
  const upcomingQC = pendingTasks.find(task => task.kind === 'Kiểm tra QC')
  const completed = projects.reduce((sum, project) => sum + project.done, 0)
  const total = projects.reduce((sum, project) => sum + project.doors, 0)
  const needsAttention = projects.filter(project => project.status === 'Cần chú ý')
  const visibleProjects = filter === 'attention' ? needsAttention : projects
  function selectProject(project, { keyboardNavigation = false, openDetails = false } = {}) {
    setInspectedProjectId(project.id)
    if (openDetails) showProject(project)
    else if (!keyboardNavigation && window.matchMedia('(max-width: 1179px)').matches) setInspectorOpen(true)
  }
  function closeInspector() {
    setInspectorOpen(false)
    requestAnimationFrame(() => controlsRef.current.find(button => button?.getAttribute('aria-pressed') === 'true')?.focus())
  }
  return <div className="dashboard-workspace">
    <h1 className="sr-only">Điều hành xưởng</h1>
    <p className="sr-only" role="status" aria-live="polite">{selected ? `Đang chọn ${selected.name}, hoàn thành ${selected.done} trên ${selected.doors} bộ cửa.` : 'Chưa có dự án được chọn.'}</p>
    <div className="dashboard-summary">
      <p><strong>Thứ Năm, 14 tháng 1</strong><span> · 2027</span></p>
      <div className="dashboard-summary-values">
        <Link to="/projects"><strong>{projects.length}</strong> dự án</Link>
        <Link to="/production"><strong>{completed} / {total}</strong> bộ cửa</Link>
        <Link to="/tasks"><strong>{tasks.length}</strong> công việc</Link>
        <Link className={shortages.length ? 'summary-attention' : ''} to="/inventory"><strong>{shortages.length}</strong> vật tư cần bổ sung</Link>
      </div>
    </div>
    <div className="dashboard-split">
      <div className="dashboard-content">
        <section className="dashboard-priorities" aria-labelledby="priority-heading">
          <div className="dashboard-section-heading"><h2 id="priority-heading">Cần anh xử lý<span className="inline-count">{shortages.length + (upcomingQC ? 1 : 0)}</span></h2><span className="section-context">Ưu tiên hôm nay</span></div>
          <div className="priority-list">
            {shortages.map(material => <Link className="priority-row" to="/inventory" key={material.id}><Package size={17} aria-hidden="true" /><span><strong>{material.name} sắp hết</strong><small>Còn {material.stock} {material.unit} · Mức tồn tối thiểu {material.min} {material.unit}</small></span><span className="priority-action">Mở kho<ChevronRight size={13} aria-hidden="true" /></span></Link>)}
            {upcomingQC && <Link className="priority-row" to="/quality"><ShieldCheck size={17} aria-hidden="true" /><span><strong>{upcomingQC.title} · {upcomingQC.project}</strong><small>{upcomingQC.time} · {upcomingQC.person}</small></span><span className="priority-action">Kiểm tra<ChevronRight size={13} aria-hidden="true" /></span></Link>}
            {!shortages.length && !upcomingQC && <p className="priority-clear">Chưa có vật tư dưới mức tồn hoặc công việc QC chờ xử lý trong dữ liệu mẫu.</p>}
          </div>
        </section>
        <section className="dashboard-projects" aria-labelledby="project-list-heading">
          <div className="dashboard-section-heading project-list-heading"><div><h2 id="project-list-heading">Dự án đang triển khai</h2><p>Tiến độ và thời hạn trong cùng một góc nhìn.</p></div><div className="segmented-control" role="group" aria-label="Lọc dự án trên tổng quan"><button aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>Tất cả</button><button aria-pressed={filter === 'attention'} onClick={() => { setFilter('attention'); if (needsAttention.length && !needsAttention.some(project => project.id === selected?.id)) setInspectedProjectId(needsAttention[0].id) }}>Cần chú ý<span>{needsAttention.length}</span></button></div></div>
          <DashboardProjectList projects={visibleProjects} selectedId={selected?.id} onSelect={selectProject} controlsRef={controlsRef} />
          <div className="dashboard-list-footer"><span>{visibleProjects.length} / {projects.length} dự án · Dữ liệu mẫu</span><Link to="/projects">Tất cả dự án<ArrowRight size={14} aria-hidden="true" /></Link></div>
          <p className="keyboard-hint"><SlidersHorizontal size={12} aria-hidden="true" />Chọn dự án để xem chi tiết. Hỗ trợ phím ↑ ↓ khi tên dự án đang được focus.</p>
        </section>
        <ProductionTrend />
        <section className="dashboard-worklist" aria-labelledby="daily-work-heading"><div className="dashboard-section-heading"><h2 id="daily-work-heading">Công việc hôm nay</h2><Link to="/tasks">Phân công<ArrowRight size={14} aria-hidden="true" /></Link></div><details><summary><ClipboardList size={15} aria-hidden="true" /><span>{pendingTasks.length} việc chưa hoàn tất</span><small>{tasks.filter(task => task.state === 'Đang làm').length} đang làm · {tasks.filter(task => task.state === 'Hoàn tất').length} hoàn tất</small><ChevronRight size={14} aria-hidden="true" /></summary><div className="dashboard-work-items">{pendingTasks.map(task => <Link to="/tasks" key={task.id}><Clock3 size={14} aria-hidden="true" /><span><strong>{task.title}</strong><small>{task.project} · {task.person}</small></span><time>{task.time}</time><span>{task.state}</span></Link>)}</div></details></section>
      </div>
      {selected && <aside className="dashboard-inspector-region" aria-label="Chi tiết dự án được chọn"><ProjectInspector project={selected} tasks={tasks} onOpenRecord={showProject} /></aside>}
    </div>
    {selected && <div className="mobile-inspector-access"><span><small>Đang chọn</small><strong>{selected.name}</strong></span><button className="secondary-button" onClick={() => setInspectorOpen(true)}>Xem chi tiết<ChevronRight size={14} aria-hidden="true" /></button></div>}
    {inspectorOpen && selected && <Modal title="Chi tiết dự án" onClose={closeInspector} variant="inspector"><ProjectInspector project={selected} tasks={tasks} onOpenRecord={showProject} embedded /></Modal>}
  </div>
}
