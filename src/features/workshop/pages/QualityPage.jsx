import { useState } from 'react'
import { useOutletContext } from 'react-router'
import { ShieldCheck, Check, LockKeyhole, ClipboardCheck, TriangleAlert } from 'lucide-react'
import DoorDrawing from '@/features/workshop/components/DoorDrawing'
import StatusBadge from '@/features/workshop/components/StatusBadge'
import '@/features/workshop/components/quality-workspace.css'

export default function QualityPage() {
  const { notify, projects } = useOutletContext()
  const [checked, setChecked] = useState([])
  const [result, setResult] = useState(null)
  const [reason, setReason] = useState('')
  const checklist = ['Kích thước và đường chéo khung đúng bản vẽ', 'Góc ghép vuông, kín và không lệch', 'Bề mặt nhôm không trầy xước hoặc biến dạng', 'Phụ kiện đủ, chắc chắn và đúng vị trí']
  return <div className="quality-workspace">
    <header className="quality-heading"><div><h1>Kiểm soát chất lượng</h1><p>Kiểm tra đúng bước. Yên tâm ở mỗi lần bàn giao.</p></div><span><ShieldCheck size={16} aria-hidden="true" />Phiếu kiểm tra mẫu</span></header>
    <div className="quality-record-context"><div><h2>Kiểm tra sau lắp khung</h2><p>{projects[0].name}<span>·</span>Cửa C01<span>·</span>Tầng 1</p></div><div className="quality-result" role="status">{result ? <StatusBadge tone={result === 'Đạt' ? 'success' : 'warning'}>{result}</StatusBadge> : <span>Chưa xác nhận kết quả</span>}</div></div>
    <div className="quality-workbench">
      <section className="quality-examination" aria-labelledby="quality-checklist-title">
        <fieldset className="quality-checklist"><legend id="quality-checklist-title">Đối chiếu từng tiêu chí</legend><p className="quality-checklist-description" id="quality-checklist-help">Kiểm tra trực tiếp trên khung trước khi đánh dấu. Cần đủ {checklist.length} tiêu chí để xác nhận đạt.</p><div className="quality-checklist-progress" aria-live="polite">{checked.length} / {checklist.length} tiêu chí đã đánh dấu</div>
          <div aria-describedby="quality-checklist-help">{checklist.map((label, index) => <label className={`quality-check-row ${checked.includes(index) ? 'quality-check-marked' : ''}`} key={label}><input type="checkbox" checked={checked.includes(index)} onChange={e => { setResult(null); setChecked(e.target.checked ? [...checked, index] : checked.filter(i => i !== index)) }} /><span>{label}</span></label>)}</div>
        </fieldset>
        <div className="quality-notes"><label className="field-label" htmlFor="quality-reason">Ghi chú / Lý do không đạt<textarea id="quality-reason" value={reason} maxLength={500} onChange={e => setReason(e.target.value)} placeholder="Mô tả rõ vị trí và nội dung cần xử lý..." rows={4} aria-describedby="quality-reason-help" /></label><div><p id="quality-reason-help">Cần nhập lý do khi ghi nhận không đạt.</p><span>{reason.length} / 500</span></div></div>
        <div className="quality-decision"><div className="quality-decision-copy"><ClipboardCheck size={18} aria-hidden="true" /><p>{result ? `Kết quả trong phiên mẫu: ${result.toLowerCase()}.` : 'Đánh dấu đủ tiêu chí để xác nhận đạt, hoặc ghi rõ lý do không đạt.'}</p></div><div className="quality-decision-actions"><button className="secondary-button quality-reject" disabled={!reason.trim()} onClick={() => { setResult('Không đạt'); notify('Đã ghi nhận kết quả không đạt trong phiên mẫu. Chưa chuyển bước trên máy chủ.') }}>Không đạt</button><button className="primary-button" disabled={checked.length !== checklist.length} onClick={() => { setResult('Đạt'); notify('Đã ghi nhận QC khung đạt trong phiên mẫu.') }}><Check size={17} aria-hidden="true" />Xác nhận đạt mẫu</button></div></div>
        <p className="quality-local-note">Kết quả chỉ dùng trong phiên xem trước, chưa gửi lên máy chủ.</p>
      </section>
      <aside className="quality-handover" aria-labelledby="quality-gates-title"><figure className="quality-door-preview"><DoorDrawing variant={20} /><figcaption>Cửa C01 · Minh họa cấu hình khung</figcaption></figure><h2 id="quality-gates-title">Trước khi lắp kính</h2><p className="quality-gates-intro">Cần đồng thời đủ ba điều kiện.</p><ul className="quality-gates"><li><span className={result === 'Đạt' ? 'quality-gate-passed' : ''}>{result === 'Đạt' ? <Check size={16} aria-hidden="true" /> : <LockKeyhole size={16} aria-hidden="true" />}</span><div><strong>QC khung đạt</strong><small>{result === 'Đạt' ? 'Đã đạt trong phiên mẫu' : result === 'Không đạt' ? 'Kết quả mẫu: không đạt' : 'Chưa có kết quả đạt'}</small></div></li><li><LockKeyhole size={16} aria-hidden="true" /><div><strong>Kính đã giao tới xưởng</strong><small>Chưa xác nhận trong prototype</small></div></li><li><LockKeyhole size={16} aria-hidden="true" /><div><strong>QC kính đạt</strong><small>Chưa xác nhận trong prototype</small></div></li></ul><div className="quality-locked-step"><LockKeyhole size={16} aria-hidden="true" /><strong>Chưa mở bước lắp kính</strong></div><p className="quality-gate-boundary"><TriangleAlert size={15} aria-hidden="true" /><span>Máy chủ phải kiểm tra đủ cả ba điều kiện trong giao dịch. QC khung đạt mẫu không tự chuyển công đoạn.</span></p></aside>
    </div>
  </div>
}
