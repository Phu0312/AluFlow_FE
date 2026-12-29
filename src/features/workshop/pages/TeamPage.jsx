import { useRef, useState } from 'react'
import { Search, UserRound, X, ShieldCheck } from 'lucide-react'
import '@/features/workshop/components/reference-workspaces.css'
const staff = [
 ['Minh Phát', 'MP', 'Chủ xưởng', 'Quản lý dự án, công thức và phê duyệt', 'blue'],
 ['Nguyễn Thành Long', 'TL', 'Tổ trưởng', 'Phân công, kiểm tra chất lượng, bảo hành', 'purple'],
 ['Lê Văn Hùng', 'VH', 'Công nhân', 'Khảo sát · Đo đạc công trình', 'teal'],
 ['Trần Minh Đức', 'MD', 'Công nhân', 'Cắt nhôm · Lắp ráp', 'orange'],
 ['Phạm Văn Tuấn', 'VT', 'Công nhân', 'Lắp ráp · Lắp đặt hiện trường', 'blue'],
 ['Đặng Hoàng Phúc', 'HP', 'Thủ kho', 'Nhập xuất vật tư · Quản lý nhôm thừa', 'pink'],
 ['Trần Quang Hải', 'QH', 'Quản trị hệ thống', 'Tài khoản · Cài đặt · Nhật ký', 'purple'],
]
export default function TeamPage() {
 const [query, setQuery] = useState('')
 const searchRef = useRef(null)
 function clearSearch() { setQuery(''); searchRef.current?.focus() }
 const rows = staff.filter(person => `${person[0]} ${person[2]}`.toLowerCase().includes(query.toLowerCase()))
 return <div className="people-workspace">
  <header className="reference-page-heading"><div><h1>Nhân sự xưởng</h1><p>Mỗi người một thế mạnh. Cùng nhau hoàn thành công trình.</p></div><span><UserRound size={16} aria-hidden="true" />5 vai trò theo đặc tả</span></header>
  <section className="people-directory" aria-labelledby="people-directory-title"><div className="people-tools"><div><h2 id="people-directory-title">Danh sách nhân sự</h2><p>{staff.length} nhân sự minh họa<span>·</span>Thông tin mẫu, chưa kết nối tài khoản</p></div><label className="reference-search"><Search size={16} aria-hidden="true" /><input ref={searchRef} type="search" aria-label="Tìm nhân sự hoặc vai trò" placeholder="Tìm tên hoặc vai trò…" value={query} onChange={e => setQuery(e.target.value)} />{query && <button className="icon-button" aria-label="Xóa từ khóa nhân sự" onClick={clearSearch}><X size={15} aria-hidden="true" /></button>}</label></div><p className="sr-only" role="status">{rows.length} nhân sự phù hợp.</p><div className="people-column-headings" aria-hidden="true"><span>Nhân sự</span><span>Vai trò</span><span>Phạm vi công việc</span></div><ul className="people-list">{rows.map(([name, initials, role, description]) => <li key={name}><article className="people-row" aria-label={name}><div className="people-identity"><span className="people-initials" aria-hidden="true">{initials}</span><h3>{name}</h3></div><p className="people-role"><span className="people-mobile-label">Vai trò</span>{role}</p><p className="people-responsibility"><span className="people-mobile-label">Phạm vi công việc</span>{description}</p></article></li>)}</ul>{!rows.length && <div className="reference-empty"><Search size={27} aria-hidden="true" /><h3>Không tìm thấy nhân sự phù hợp</h3><p>Thử tên hoặc vai trò khác trong danh sách mẫu.</p><button className="secondary-button" onClick={clearSearch}>Xóa tìm kiếm</button></div>}<p className="people-list-count">Hiển thị {rows.length} / {staff.length} nhân sự</p></section>
  <section className="people-access-note" aria-labelledby="people-access-title"><div><ShieldCheck size={20} aria-hidden="true" /><h2 id="people-access-title">Vai trò và quyền truy cập</h2></div><ul><li>Chủ xưởng quyết định vai trò nhân sự.</li><li>Quản trị hệ thống tạo hoặc vô hiệu hóa tài khoản.</li><li>Công nhân không được xem giá và chi phí.</li></ul><p>Trang này chưa triển khai cơ chế xác thực hoặc phân quyền.</p></section>
 </div>
}
