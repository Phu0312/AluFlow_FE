import { useState } from 'react'
import { Layers, ArrowUpRight, Info } from 'lucide-react'
import DoorDrawing from '@/features/workshop/components/DoorDrawing'
import Modal from '@/features/workshop/components/Modal'
import '@/features/workshop/components/reference-workspaces.css'
const models = [
 { name: 'Cửa đi mở quay 2 cánh', system: 'Xingfa hệ 55', width: 1800, height: 2200, tag: 'Cửa đi' },
 { name: 'Cửa sổ mở quay 2 cánh', system: 'Xingfa hệ 55', width: 1200, height: 1400, tag: 'Cửa sổ' },
 { name: 'Cửa đi mở trượt', system: 'Xingfa hệ 93', width: 2400, height: 2200, tag: 'Cửa đi' },
 { name: 'Vách kính cố định', system: 'Xingfa hệ 65', width: 1500, height: 2000, tag: 'Vách kính' },
]
export default function CatalogPage() {
  const [filter, setFilter] = useState('Tất cả')
  const [selected, setSelected] = useState(null)
   const rows = models.filter(model => filter === 'Tất cả' || model.tag === filter)
  return <div className="model-workspace">
    <header className="reference-page-heading"><div><h1>Danh mục cửa & hệ nhôm</h1><p>Một thư viện rõ ràng. Đồng nhất từ thiết kế đến sản xuất.</p></div><span><Layers size={16} aria-hidden="true" />4 cấu hình mẫu</span></header>
    <div className="model-toolbar"><div className="model-scopes" role="group" aria-label="Lọc cấu hình cửa">{['Tất cả', 'Cửa đi', 'Cửa sổ', 'Vách kính'].map(tab => <button key={tab} onClick={() => setFilter(tab)} aria-pressed={filter === tab}>{tab}</button>)}</div><span>{rows.length} cấu hình đang xem</span></div>
    <section className="model-library" aria-labelledby="model-library-title"><h2 id="model-library-title" className="sr-only">Thư viện cấu hình cửa mẫu</h2><p className="sr-only" role="status">{rows.length} cấu hình phù hợp.</p><ul className="model-plates">{rows.map((model, index) => <li key={model.name}><button className="model-plate" onClick={() => setSelected(model)} aria-label={`Xem thông số ${model.name}`}><span className="model-visual"><DoorDrawing width={model.width} height={model.height} variant={index} /></span><span className="model-meta"><strong>{model.name}</strong><span className="model-classification">{model.tag}<span>·</span>{model.system}</span><span className="model-size"><span>Rộng × Cao</span><strong>{model.width} × {model.height}<small>mm</small></strong></span><span className="model-open">Xem thông số<ArrowUpRight size={15} aria-hidden="true" /></span></span></button></li>)}</ul><div className="model-illustration-note"><Info size={18} aria-hidden="true" /><p>Hình vẽ hiện dùng cùng một sơ đồ minh họa. Công thức, cấu tạo thanh và bản vẽ theo kiểu cửa chưa được triển khai; không dùng cấu hình mẫu để đặt vật tư.</p></div></section>
{selected && <Modal title={selected.name} onClose={() => setSelected(null)}><div className="model-record-detail"><DoorDrawing width={selected.width} height={selected.height} variant={10} /><dl className="detail-list"><div><dt>Hệ nhôm</dt><dd>{selected.system}</dd></div><div><dt>Rộng × cao</dt><dd>{selected.width} × {selected.height} mm</dd></div><div><dt>Phiên bản công thức</dt><dd>Chưa tích hợp</dd></div></dl><p className="info-note">Công thức phải được thử với kích thước mẫu trước khi xuất bản; mỗi báo giá giữ lại phiên bản đã dùng.</p></div></Modal>}
 </div>
}
