import { Link } from 'react-router'
import { ArrowLeft, FolderSearch } from 'lucide-react'
export default function NotFoundPage() { return <div className="page not-found"><FolderSearch size={48} /><h1>Không tìm thấy trang</h1><p>Đường dẫn này chưa có trong bản xem trước AluFlow.</p><Link to="/" className="primary-button"><ArrowLeft size={17} />Về tổng quan</Link></div> }
