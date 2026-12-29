import { useState } from 'react'
import { useOutletContext } from 'react-router'
import { Plus, Search, TriangleAlert, PackageCheck, ClipboardCheck, Archive, X, ArrowDown } from 'lucide-react'
import Modal from '@/features/workshop/components/Modal'
import IncomingMaterialGuide from '@/features/workshop/components/IncomingMaterialGuide'
import { normalizeText } from '@/features/workshop/utils/demo-data'
import '@/features/workshop/components/inventory-workspace.css'

export default function InventoryPage() {
  const { materials, setMaterials, notify } = useOutletContext()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Tất cả')
  const [receipt, setReceipt] = useState(false)
  const [receiptMaterialId, setReceiptMaterialId] = useState(materials[0]?.id)
  const receiptMaterial = materials.find(item => item.id === receiptMaterialId) || materials[0]
  const rows = materials.filter(item => normalizeText(`${item.name} ${item.id}`).includes(normalizeText(query)) && (category === 'Tất cả' || category === 'Sắp hết' && item.stock < item.min || item.category === category))
  const lowStock = materials.filter(item => item.stock < item.min).length
  function receive(event) { event.preventDefault(); const form = new FormData(event.currentTarget); const id = form.get('material'); const quantity = Number(form.get('quantity')); setMaterials(previous => previous.map(item => item.id === id ? { ...item, stock: item.stock + quantity } : item)); setReceipt(false); notify('Đã cập nhật tồn kho trong bản xem trước. Chưa tạo phiếu nhập thật.') }
  return <div className="inventory-workspace">
    <header className="stock-heading"><div><h1>Kho vật tư</h1><p>Đủ vật tư, đúng vị trí. Chủ động trước mỗi kế hoạch cắt.</p></div><button className="primary-button" onClick={() => { setReceiptMaterialId(materials[0]?.id); setReceipt(true) }}><Plus size={16} aria-hidden="true" />Nhập vật tư</button></header>
    <section className="receiving-flow" aria-labelledby="receiving-flow-title">
      <div className="receiving-flow-title"><div><h2 id="receiving-flow-title">Từ hàng nhận đến vật tư sẵn dùng</h2><p>Quy trình kiểm tra hàng nhập · Hướng dẫn thao tác</p></div><a href="#incoming-material-checks">Tiêu chí kiểm tra<ArrowDown size={14} aria-hidden="true" /></a></div>
      <ol><li><PackageCheck size={19} aria-hidden="true" /><div><h3>1. Tiếp nhận</h3><p>Đối chiếu mã, quy cách và số lượng giao.</p></div></li><li><ClipboardCheck size={19} aria-hidden="true" /><div><h3>2. Kiểm tra chất lượng</h3><p>Kiểm tra vật tư thực tế; tách riêng hàng lỗi.</p></div></li><li><Archive size={19} aria-hidden="true" /><div><h3>3. Ghi nhận nhập kho</h3><p>Đối chiếu số lượng nhận và vị trí kệ.</p></div></li></ol>
      <p className="receiving-scope">Prototype chỉ cập nhật tồn kho mẫu, chưa lưu kết quả QC hoặc theo dõi lô nhập.</p>
    </section>
    <section className="stock-register" aria-labelledby="stock-register-title">
      <div className="stock-register-title"><div><h2 id="stock-register-title">Tồn kho hiện tại</h2><p>{materials.length} mã vật tư<span>·</span>{lowStock} dưới mức tối thiểu<span>·</span>{new Set(materials.map(item => item.location)).size} vị trí kệ</p></div><span className="stock-data-label">Dữ liệu mẫu</span></div>
      <div className="stock-tools"><div className="stock-scopes" role="group" aria-label="Lọc vật tư">{['Tất cả', 'Nhôm', 'Kính', 'Phụ kiện', 'Sắp hết'].map(tab => <button aria-pressed={category === tab} key={tab} onClick={() => setCategory(tab)}>{tab}{tab === 'Sắp hết' && <span>{lowStock}</span>}</button>)}</div><label className="stock-search"><Search size={16} aria-hidden="true" /><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Tên hoặc mã vật tư…" aria-label="Tìm vật tư" />{query && <button className="icon-button" aria-label="Xóa từ khóa vật tư" onClick={() => setQuery('')}><X size={15} aria-hidden="true" /></button>}</label></div>
      <p className="sr-only" role="status">{rows.length} mã vật tư phù hợp. {lowStock} mã dưới mức tối thiểu trong toàn kho.</p>
      <div className="stock-table-scroll"><table className="stock-table" role="table"><caption className="sr-only">Tồn kho vật tư mẫu. Trạng thái bổ sung chỉ căn cứ số lượng, không phải kết quả QC.</caption><thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Vật tư / Quy cách</th><th scope="col" role="columnheader">Phân loại</th><th scope="col" role="columnheader">Tồn kho</th><th scope="col" role="columnheader">Tối thiểu</th><th scope="col" role="columnheader">Vị trí</th><th scope="col" role="columnheader">Tình trạng tồn</th></tr></thead><tbody role="rowgroup">{rows.map(item => <tr key={item.id} role="row">
        <th role="rowheader" scope="row" className="stock-material"><strong>{item.name}</strong><small>{item.id} · {item.spec}</small></th>
        <td role="cell" className="stock-category"><span className="stock-mobile-label" aria-hidden="true">Loại</span>{item.category}</td>
        <td role="cell" className={`stock-quantity ${item.stock < item.min ? 'stock-quantity-low' : ''}`}><span className="stock-mobile-label" aria-hidden="true">Tồn kho</span><strong>{item.stock}</strong><span className="stock-unit">{item.unit}</span></td>
        <td role="cell" className="stock-minimum"><span className="stock-mobile-label" aria-hidden="true">Tối thiểu</span>{item.min}<span className="stock-unit">{item.unit}</span></td>
        <td role="cell" className="stock-location"><span className="stock-mobile-label" aria-hidden="true">Vị trí</span>{item.location}</td>
        <td role="cell" className="stock-condition">{item.stock < item.min ? <span className="stock-shortage"><TriangleAlert size={14} aria-hidden="true" /><span>Cần bổ sung<small>Thiếu {item.min - item.stock} {item.unit} so với mức tối thiểu</small></span></span> : <span className="stock-sufficient">Đủ tồn kho</span>}</td>
      </tr>)}</tbody></table></div>
      {!rows.length && <div className="stock-empty"><Search size={27} aria-hidden="true" /><h3>Không tìm thấy vật tư phù hợp</h3><p>Thử tên, mã vật tư khác hoặc bỏ bộ lọc.</p><button className="secondary-button" onClick={() => { setQuery(''); setCategory('Tất cả') }}>Xóa bộ lọc</button></div>}
      <div className="stock-list-footer"><span>Hiển thị {rows.length} / {materials.length} mã vật tư</span><span>Đơn vị quản lý riêng theo từng mã</span></div>
    </section>
    <section className="incoming-checks" id="incoming-material-checks" aria-labelledby="incoming-checks-title" tabIndex={-1}><div className="incoming-checks-title"><ClipboardCheck size={20} aria-hidden="true" /><div><h2 id="incoming-checks-title">Kiểm tra chất lượng vật tư nhập</h2><p>Tiêu chí đối chiếu tại bước tiếp nhận; không phải kết quả kiểm tra của các mã đang tồn.</p></div></div><IncomingMaterialGuide /><p className="incoming-exception"><TriangleAlert size={16} aria-hidden="true" /><span>Nếu phát hiện sai quy cách hoặc hư hỏng, tách riêng hàng lỗi và báo người phụ trách để đối chiếu với nhà cung cấp.</span></p></section>
    {receipt && <Modal title="Nhập vật tư mẫu" onClose={() => setReceipt(false)}><div className="stock-receipt"><p className="stock-receipt-intro">Thử cập nhật tồn kho trong phiên xem trước.</p><form className="form-stack" onSubmit={receive}><label>Vật tư<select name="material" value={receiptMaterial.id} onChange={event => setReceiptMaterialId(event.target.value)}>{materials.map(item => <option key={item.id} value={item.id}>{item.name} ({item.unit})</option>)}</select></label><div className="receipt-check-guide"><h3><ClipboardCheck size={16} aria-hidden="true" />Đối chiếu trước khi ghi nhận</h3><IncomingMaterialGuide category={receiptMaterial.category} compact /><p>Hướng dẫn tham khảo. Biểu mẫu chưa lưu kết quả QC; xác nhận sẽ cộng số lượng vào tồn kho mẫu.</p></div><label>Số lượng nhập ({receiptMaterial.unit})<input type="number" name="quantity" min="1" max="10000" defaultValue="10" required /></label><label>Ghi chú<input name="note" placeholder="Ví dụ: Nhập bổ sung từ nhà cung cấp" maxLength={180} /></label><div className="form-actions"><button type="button" className="secondary-button" onClick={() => setReceipt(false)}>Hủy</button><button className="primary-button" type="submit">Xác nhận nhập mẫu</button></div></form></div></Modal>}
  </div>
}
