import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Dialog } from 'radix-ui'
import { Search, Bell, Plus, ArrowUpRight, PanelLeftClose, PanelLeftOpen, Menu, X, Check, Command, FolderKanban } from 'lucide-react'
import { initialProjects, initialTasks, initialMaterials, normalizeText } from '@/features/workshop/utils/demo-data'
import WorkspaceNavigation from '@/features/workshop/components/WorkspaceNavigation'
import Modal from '@/features/workshop/components/Modal'
import DoorDrawing from '@/features/workshop/components/DoorDrawing'
import StatusBadge from '@/features/workshop/components/StatusBadge'
import '@/features/workshop/components/workshop.css'
import '@/features/workshop/components/workspace-tokens.css'
import '@/features/workshop/components/workspace-shell.css'

const viewTitles = {
  '/': 'Điều hành xưởng', '/projects': 'Dự án', '/production': 'Kế hoạch sản xuất',
  '/inventory': 'Kho vật tư', '/tasks': 'Phân công công việc', '/quality': 'Kiểm soát chất lượng',
  '/warranty': 'Bảo hành', '/reports': 'Báo cáo', '/catalog': 'Danh mục cửa & hệ nhôm',
  '/team': 'Nhân sự', '/settings': 'Cài đặt',
}

export default function WorkshopLayout() {
  const location = useLocation()
  const [projects, setProjects] = useState(initialProjects)
  const [tasks, setTasks] = useState(initialTasks)
  const [materials, setMaterials] = useState(initialMaterials)
  const [inspectedProjectId, setInspectedProjectId] = useState(initialProjects[0].id)
  const [search, setSearch] = useState('')
  const [sidebar, setSidebar] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [modal, setModal] = useState(null)
  const [selected, setSelected] = useState(null)
  const [toast, setToast] = useState('')
  const [popover, setPopover] = useState(null)
  const [noticeRead, setNoticeRead] = useState(false)
  const searchRef = useRef(null)
  const notificationsRef = useRef(null)
  const notificationsButtonRef = useRef(null)
  const searchResultsRef = useRef(null)
  const isDashboard = location.pathname === '/'

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 4000)
    return () => clearTimeout(timer)
  }, [toast])
  useEffect(() => {
    const onKey = event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (window.matchMedia('(max-width: 767px)').matches) setModal('search')
        else searchRef.current?.focus()
      }
      if (event.key === 'Escape') {
        if (notificationsRef.current?.contains(document.activeElement)) notificationsButtonRef.current?.focus()
        setPopover(null)
        setSearch('')
      }
    }
    const onPointerDown = event => {
      if (!notificationsRef.current?.contains(event.target)) setPopover(null)
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [])

  const notify = message => setToast(message)
  const showProject = project => { setInspectedProjectId(project.id); setSelected(project); setSearch(''); setModal(null) }
  const openModal = value => { setSidebar(false); setPopover(null); setModal(value) }
  const navigate = () => { setSidebar(false); setPopover(null); setSearch('') }
  function createProject(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name')).trim()
    const customer = String(form.get('customer')).trim()
    if (!name || !customer) return
    const date = String(form.get('due')).split('-').reverse().join('/')
    setProjects(previous => [{ id: `DA-DEMO-${String(previous.length + 1).padStart(3, '0')}`, name, customer, address: String(form.get('address')).trim(), initials: customer.split(' ').slice(-2).map(word => word[0]).join('').toUpperCase(), doors: Number(form.get('doors')), done: 0, stage: 'Đã khảo sát', status: 'Chờ xác nhận', due: date, color: 'blue' }, ...previous])
    setModal(null)
    notify('Đã thêm dự án vào bản xem trước. Dữ liệu chưa gửi lên máy chủ.')
  }
  const matches = projects.filter(project => normalizeText(`${project.name} ${project.customer} ${project.id}`).includes(normalizeText(search)))
  const navigationProps = { projectCount: projects.length, onNavigate: navigate, onHelp: () => openModal('help'), onProfile: () => openModal('profile'), onNotifications: () => openModal('notifications'), unreadNotifications: !noticeRead }
  const renderSearchResults = () => <div ref={searchResultsRef} className="search-results" role="region" aria-label="Kết quả tìm dự án">
    <p className="search-results-label">Dự án phù hợp</p>
    {matches.map(project => <button key={project.id} onClick={() => showProject(project)}><FolderKanban size={17} aria-hidden="true" /><span><strong>{project.name}</strong><small>{project.customer}</small></span><ArrowUpRight size={16} aria-hidden="true" /></button>)}
    {!matches.length && <p className="search-empty" role="status">Không tìm thấy dự án phù hợp.</p>}
  </div>

  return <Dialog.Root open={sidebar} onOpenChange={setSidebar}>
    <div className={`workshop-app apple-workspace ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <a className="skip-link" href="#main-content">Đến nội dung chính</a>
      <aside className="sidebar" id="desktop-navigation" aria-label="Thanh điều hướng"><WorkspaceNavigation {...navigationProps} /></aside>
      <div className="workspace-main">
        <header className="topbar">
          <div className="topbar-start">
            <button className="icon-button desktop-sidebar-toggle" aria-label={collapsed ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'} aria-expanded={!collapsed} aria-controls="desktop-navigation" onClick={() => setCollapsed(!collapsed)} title={collapsed ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'}>
              {collapsed ? <PanelLeftOpen size={20} aria-hidden="true" /> : <PanelLeftClose size={20} aria-hidden="true" />}
            </button>
            <Dialog.Trigger asChild><button className="icon-button mobile-menu" aria-label="Mở điều hướng"><Menu size={21} aria-hidden="true" /></button></Dialog.Trigger>
            <span className="toolbar-view-title">{viewTitles[location.pathname] || 'Không tìm thấy trang'}</span>
          </div>
          <div className="topbar-actions">
            <div className="global-search">
              <Search size={15} aria-hidden="true" />
              <input ref={searchRef} type="search" aria-label="Tìm dự án, khách hàng hoặc mã dự án" placeholder="Tìm kiếm" value={search} onChange={event => setSearch(event.target.value)} onKeyDown={event => { if (event.key === 'ArrowDown' && search.trim()) { event.preventDefault(); searchResultsRef.current?.querySelector('button')?.focus() } }} />
              <kbd><Command size={10} aria-hidden="true" /> K</kbd>
              {search.trim() && modal !== 'search' && renderSearchResults()}
            </div>
            <button className="icon-button mobile-search-button" aria-label="Tìm kiếm dự án" onClick={() => openModal('search')}><Search size={19} aria-hidden="true" /></button>
            <div className="popover-anchor" ref={notificationsRef}>
              <button ref={notificationsButtonRef} className="icon-button notification-button" aria-label={noticeRead ? 'Thông báo đã đọc' : 'Thông báo chưa đọc'} aria-expanded={popover === 'notifications'} aria-controls={popover === 'notifications' ? 'notifications-panel' : undefined} onClick={() => setPopover(popover === 'notifications' ? null : 'notifications')}>
                <Bell size={18} aria-hidden="true" />{!noticeRead && <span className="notification-dot" />}
              </button>
              {popover === 'notifications' && <div className="header-popover" id="notifications-panel" role="region" aria-label="Thông báo mẫu">
                <div className="panel-heading"><h2>Thông báo mẫu</h2><button className="text-button" onClick={() => { setNoticeRead(true); notify('Đã đánh dấu thông báo mẫu là đã đọc.') }}>Đọc tất cả</button></div>
                <p><strong>Nhôm Xingfa 55 sắp hết</strong><br /><small>Kho còn 8 cây, dưới mức tối thiểu 15 cây.</small></p>
                <p><strong>Khung cửa cần kiểm tra</strong><br /><small>Văn phòng An Phú · Đợt kiểm tra lúc 10:00.</small></p>
              </div>}
            </div>
            {isDashboard && <button className="primary-button toolbar-create" onClick={() => openModal('project')} aria-label="Tạo dự án"><Plus size={16} aria-hidden="true" /><span>Tạo dự án</span></button>}
          </div>
        </header>
        <main id="main-content" tabIndex={-1}>
          <Outlet context={{ projects, setProjects, tasks, setTasks, materials, setMaterials, notify, showProject, inspectedProjectId, setInspectedProjectId, createProject: () => openModal('project') }} />
        </main>
        <footer className="app-footer"><span>AluFlow · Không gian điều hành xưởng</span><span><i className="demo-dot" aria-hidden="true" />Bản xem trước · Dữ liệu mẫu</span></footer>
      </div>
    {toast && <div className="toast" role="status"><Check size={18} /><span>{toast}</span><button className="icon-button" aria-label="Đóng thông báo" onClick={() => setToast('')}><X size={16} /></button></div>}
    {modal === 'project' && <Modal title="Tạo dự án mới" onClose={() => setModal(null)}><p className="muted">Thông tin chỉ được lưu trong phiên xem trước này.</p><form onSubmit={createProject} className="form-stack"><label>Tên dự án<input name="name" required maxLength={100} placeholder="Ví dụ: Nhà phố Thủ Đức" /></label><label>Khách hàng<input name="customer" required maxLength={80} placeholder="Họ và tên khách hàng" /></label><label>Địa chỉ công trình<input name="address" required maxLength={180} placeholder="Địa chỉ khảo sát và lắp đặt" /></label><div className="form-grid"><label>Số bộ cửa<input name="doors" type="number" min="1" max="500" required defaultValue="12" /></label><label>Ngày bàn giao dự kiến<input name="due" type="date" required /></label></div><div className="form-actions"><button type="button" className="secondary-button" onClick={() => setModal(null)}>Hủy</button><button className="primary-button" type="submit"><Plus size={16} />Tạo dự án mẫu</button></div></form></Modal>}
    {selected && <Modal title={selected.name} onClose={() => setSelected(null)} wide><div className="project-detail-grid"><div className="detail-drawing"><DoorDrawing /><small>Minh họa cấu hình cửa · Không phải bản vẽ thi công</small></div><div><StatusBadge>{selected.status}</StatusBadge><dl className="detail-list"><div><dt>Mã dự án</dt><dd>{selected.id}</dd></div><div><dt>Khách hàng</dt><dd>{selected.customer}</dd></div><div><dt>Địa chỉ</dt><dd>{selected.address}</dd></div><div><dt>Hạn bàn giao</dt><dd>{selected.due}</dd></div><div><dt>Số lượng</dt><dd>{selected.doors} bộ cửa</dd></div><div><dt>Công đoạn hiện tại</dt><dd>{selected.stage}</dd></div></dl><div className="progress-heading"><span>Tiến độ sản xuất</span><strong>{Math.round(selected.done / selected.doors * 100)}%</strong></div><progress max={selected.doors} value={selected.done} aria-label={`Tiến độ ${selected.name}`} /><p className="info-note">Chi tiết minh họa. Công thức, giá và các bước phê duyệt sẽ được kiểm soát bởi máy chủ khi tích hợp API.</p></div></div></Modal>}
    {modal === 'help' && <Modal title="Chào mừng đến với AluFlow" onClose={() => setModal(null)}><p>Quản lý công việc từ khảo sát, báo giá, lập sơ đồ cắt đến sản xuất và bàn giao.</p><ul className="help-list"><li><strong>Dự án:</strong> tìm kiếm, lọc và xem thông tin công trình.</li><li><strong>Sản xuất:</strong> xem sơ đồ cắt minh họa và các bước kiểm soát.</li><li><strong>Kho vật tư:</strong> theo dõi tồn và thử nhập vật tư mẫu.</li><li><strong>Phân công:</strong> theo dõi và cập nhật trạng thái công việc mẫu.</li></ul><p className="info-note">Đây là prototype frontend theo tài liệu AluFlow. Thay đổi không được lưu sau khi tải lại trang; không có kết nối API hay phân quyền thực tế.</p></Modal>}
    {modal === 'profile' && <Modal title="Tài khoản xem trước" onClose={() => setModal(null)}><div className="profile-intro"><span className="avatar user-avatar">MP</span><div><h3>Minh Phát</h3><p>Chủ xưởng · Xưởng nhôm Minh Phát</p></div></div><p className="info-note">Phiên này dùng vai trò chủ xưởng để review giao diện. Chưa tích hợp đăng nhập, JWT hoặc phân quyền thực tế.</p></Modal>}
    {modal === 'notifications' && <Modal title="Thông báo mẫu" onClose={() => setModal(null)}><div className="mobile-notifications"><p><strong>Nhôm Xingfa 55 sắp hết</strong><small>Kho còn 8 cây, dưới mức tối thiểu 15 cây.</small></p><p><strong>Khung cửa cần kiểm tra</strong><small>Văn phòng An Phú · Đợt kiểm tra lúc 10:00.</small></p><button className="secondary-button" onClick={() => { setNoticeRead(true); notify('Đã đánh dấu thông báo mẫu là đã đọc.') }}>Đánh dấu tất cả đã đọc</button></div></Modal>}
    {modal === 'search' && <Modal title="Tìm kiếm dự án" onClose={() => { setModal(null); setSearch('') }}><label className="field-label">Tên dự án, khách hàng hoặc mã dự án<input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Ví dụ: Thảo Điền" /></label><div className="mobile-search-results">{renderSearchResults()}</div></Modal>}
    </div>
    <Dialog.Portal>
      <Dialog.Overlay className="apple-workspace navigation-backdrop" />
      <Dialog.Content className="apple-workspace mobile-navigation-panel" onCloseAutoFocus={event => { if (modal) event.preventDefault() }}>
        <Dialog.Title className="sr-only">Điều hướng AluFlow</Dialog.Title>
        <Dialog.Description className="sr-only">Chọn khu vực làm việc. Nhấn Escape hoặc nút đóng để quay lại nội dung.</Dialog.Description>
        <Dialog.Close asChild><button className="icon-button navigation-close" aria-label="Đóng điều hướng"><X size={20} aria-hidden="true" /></button></Dialog.Close>
        <WorkspaceNavigation {...navigationProps} />
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
}
