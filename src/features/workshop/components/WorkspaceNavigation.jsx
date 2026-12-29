import { NavLink } from 'react-router'
import { LayoutDashboard, FolderKanban, ScanLine, Package, ClipboardList, PanelsTopLeft, ShieldCheck, Wrench, Users, Settings2, ChartNoAxesCombined, ChevronDown, HelpCircle, Bell } from 'lucide-react'

const groups = [
  { name: 'Không gian làm việc', items: [
    { label: 'Tổng quan', path: '/', icon: LayoutDashboard },
    { label: 'Dự án', path: '/projects', icon: FolderKanban },
    { label: 'Sản xuất', path: '/production', icon: ScanLine },
    { label: 'Phân công', path: '/tasks', icon: ClipboardList },
  ] },
  { name: 'Vận hành', items: [
    { label: 'Vật tư', path: '/inventory', icon: Package },
    { label: 'Chất lượng', path: '/quality', icon: ShieldCheck },
    { label: 'Bảo hành', path: '/warranty', icon: Wrench },
    { label: 'Báo cáo', path: '/reports', icon: ChartNoAxesCombined },
  ] },
  { name: 'Quản lý', items: [
    { label: 'Danh mục', path: '/catalog', icon: PanelsTopLeft },
    { label: 'Nhân sự', path: '/team', icon: Users },
    { label: 'Cài đặt', path: '/settings', icon: Settings2 },
  ] },
]

export default function WorkspaceNavigation({ projectCount, onNavigate, onHelp, onProfile, onNotifications, unreadNotifications }) {
  return <>
    <NavLink to="/" className="brand" aria-label="AluFlow — Tổng quan" onClick={onNavigate}>
      <span className="brand-symbol"><PanelsTopLeft size={22} strokeWidth={1.7} aria-hidden="true" /></span>
      <span className="brand-wordmark">AluFlow</span>
    </NavLink>
    <div className="workspace-switch">
      <span className="workspace-monogram" aria-hidden="true">M</span>
      <span><strong>Minh Phát</strong><small>Xưởng nhôm kính · Mẫu</small></span>
    </div>
    <nav aria-label="Điều hướng chính">
      {groups.map(group => <div className="navigation-group" key={group.name}>
        <p className="nav-section-label">{group.name}</p>
        {group.items.map(({ label, path, icon: Icon }) => <NavLink
          key={path} to={path} end={path === '/'} aria-label={label} title={label}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          onClick={onNavigate}
        >
          <Icon size={18} strokeWidth={1.65} aria-hidden="true" />
          <span>{label}</span>{path === '/projects' && <small aria-label={`${projectCount} dự án`}>{projectCount}</small>}
        </NavLink>)}
      </div>)}
    </nav>
    <div className="sidebar-bottom">
      <button className="support-button navigation-notifications" onClick={onNotifications} title="Thông báo" aria-label={unreadNotifications ? 'Thông báo chưa đọc' : 'Thông báo'}><Bell size={17} aria-hidden="true" /><span>Thông báo</span>{unreadNotifications && <i className="navigation-notification-dot" aria-hidden="true" />}</button>
      <button className="support-button" onClick={onHelp} title="Trung tâm trợ giúp" aria-label="Trung tâm trợ giúp"><HelpCircle size={17} aria-hidden="true" /><span>Trợ giúp</span></button>
      <div className="sidebar-demo"><i aria-hidden="true" /><span>Bản xem trước · Dữ liệu mẫu</span></div>
      <button className="sidebar-user" onClick={onProfile} aria-label="Thông tin tài khoản Minh Phát, chủ xưởng">
        <span className="avatar user-avatar" aria-hidden="true">MP</span>
        <span><strong>Minh Phát</strong><small>Chủ xưởng</small></span>
        <ChevronDown size={13} aria-hidden="true" />
      </button>
    </div>
  </>
}
