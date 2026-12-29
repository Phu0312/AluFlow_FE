import { useRef, useState } from 'react'
import { useOutletContext } from 'react-router'
import { Download, Search, Plus, ArrowRight, X, SearchX } from 'lucide-react'
import ProjectTable from '@/features/workshop/components/ProjectTable'
import ProjectInspector from '@/features/workshop/components/ProjectInspector'
import Modal from '@/features/workshop/components/Modal'
import { normalizeText } from '@/features/workshop/utils/demo-data'
import '@/features/workshop/components/dashboard.css'
import '@/features/workshop/components/project-workspace.css'

export default function ProjectsPage() {
  const { projects, tasks, showProject, createProject, notify } = useOutletContext()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('Tất cả')
  const [sort, setSort] = useState('default')
  const [selectedId, setSelectedId] = useState(projects[0]?.id)
  const [inspectorOpen, setInspectorOpen] = useState(false)
  const listRef = useRef(null)
  const filtered = projects.filter(p => normalizeText(`${p.name} ${p.customer} ${p.id}`).includes(normalizeText(query)) && (filter === 'Tất cả' || p.status === filter))
  const rows = sort === 'progress' ? [...filtered].sort((a, b) => b.done / b.doors - a.done / a.doors) : filtered
  const selected = rows.find(project => project.id === selectedId) || rows[0]
  const totalDoors = projects.reduce((sum, project) => sum + project.doors, 0)
  function inspect(project, { keyboard = false } = {}) {
    setSelectedId(project.id)
    if (!keyboard && window.matchMedia('(max-width: 1399px)').matches) setInspectorOpen(true)
  }
  function closeInspector() {
    setInspectorOpen(false)
    requestAnimationFrame(() => listRef.current?.querySelector('.register-project-button[aria-pressed="true"]')?.focus())
  }
  function download() {
    const escape = value => `"${String(value).replaceAll('"', '""')}"`
    const csv = [['Mã dự án', 'Dự án', 'Khách hàng', 'Số bộ cửa', 'Đã hoàn thành', 'Trạng thái'], ...rows.map(p => [p.id, p.name, p.customer, p.doors, p.done, p.status])].map(row => row.map(escape).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8;' }))
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'aluflow-du-an-mau.csv'; anchor.click(); setTimeout(() => URL.revokeObjectURL(url), 1000)
    notify('Đã xuất danh sách dự án mẫu theo bộ lọc hiện tại.')
  }
  return <div className="project-library">
    <div className="register-heading"><div><h1>Công trình đang theo dõi</h1><p>{projects.length} dự án<span>·</span>{totalDoors} bộ cửa<span>·</span>Dữ liệu mẫu</p></div><div className="register-actions"><button className="secondary-button" onClick={download}><Download size={16} aria-hidden="true" />Xuất CSV</button><button className="primary-button" onClick={createProject}><Plus size={16} aria-hidden="true" />Tạo dự án</button></div></div>
    <div className="register-split">
      <section className="register-main" aria-label="Danh sách công trình" ref={listRef}>
        <div className="register-filterbar"><div className="register-scopes" role="group" aria-label="Lọc trạng thái dự án">{['Tất cả', 'Đúng tiến độ', 'Cần chú ý', 'Chờ xác nhận'].map(label => <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}{label === 'Tất cả' && <span>{projects.length}</span>}</button>)}</div></div>
        <div className="register-searchbar"><label className="register-search"><Search size={16} aria-hidden="true" /><input type="search" aria-label="Tìm trong danh sách dự án" placeholder="Tên dự án, khách hàng hoặc mã..." value={query} onChange={event => setQuery(event.target.value)} />{query && <button className="icon-button" aria-label="Xóa từ khóa tìm kiếm" onClick={() => setQuery('')}><X size={14} aria-hidden="true" /></button>}</label><label className="register-sort"><span>Sắp xếp</span><select aria-label="Sắp xếp dự án" value={sort} onChange={event => setSort(event.target.value)}><option value="default">Mới nhất</option><option value="progress">Tiến độ giảm dần</option></select></label></div>
        <p className="sr-only" role="status">{rows.length} dự án phù hợp. {selected ? `Đang chọn ${selected.name}.` : 'Không có kết quả.'}</p>
        {rows.length ? <ProjectTable projects={rows} onSelect={showProject} onInspect={inspect} selectedId={selected?.id} /> : <div className="register-empty"><SearchX size={29} aria-hidden="true" /><h2>Không tìm thấy dự án phù hợp</h2><p>Thử tên khác hoặc bỏ bộ lọc để xem lại toàn bộ công trình.</p><button className="secondary-button" onClick={() => { setQuery(''); setFilter('Tất cả') }}>Xóa bộ lọc</button></div>}
        <div className="register-list-footer"><span>Hiển thị {rows.length} / {projects.length} dự án</span><span>Đơn vị: bộ cửa</span></div>
        <div className="register-guidance"><p>Chọn một công trình để xem khách hàng, tiến độ và công việc liên quan.</p><small>Dùng ↑ ↓ để chuyển lựa chọn khi tên dự án đang được focus.</small></div>
      </section>
      <aside className="register-inspector" aria-label="Inspector dự án">{selected ? <ProjectInspector project={selected} tasks={tasks} onOpenRecord={showProject} /> : <div className="register-inspector-empty"><Search size={25} aria-hidden="true" /><p>Thông tin công trình sẽ xuất hiện tại đây khi có dự án phù hợp.</p></div>}</aside>
    </div>
    {selected && <div className="register-mobile-detail"><span><small>Đang chọn</small><strong>{selected.name}</strong></span><button className="secondary-button" onClick={() => setInspectorOpen(true)}>Chi tiết<ArrowRight size={14} aria-hidden="true" /></button></div>}
    {inspectorOpen && selected && <Modal title="Chi tiết công trình" onClose={closeInspector} variant="inspector"><ProjectInspector project={selected} tasks={tasks} onOpenRecord={showProject} embedded /></Modal>}
  </div>
}
