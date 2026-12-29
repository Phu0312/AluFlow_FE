import { useState } from 'react'
import { useOutletContext } from 'react-router'
import { CircleCheck, ChevronDown, GitBranch, Info, LockKeyhole, QrCode, Check, ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import StatusBadge from '@/features/workshop/components/StatusBadge'
import ProductionProgress from '@/features/workshop/components/ProductionProgress'
import CuttingPlanDiagram from '@/features/workshop/components/CuttingPlanDiagram'
import '@/features/workshop/components/production-workspace.css'

export default function ProductionPage() {
  const { projects, notify } = useOutletContext()
  const [projectId, setProjectId] = useState(projects[0].id)
  const [option, setOption] = useState('reuse')
  const project = projects.find(p => p.id === projectId)
  const canPlan = !['Đã khảo sát', 'Đã báo giá'].includes(project.stage)
  const [approved, setApproved] = useState({})
  const bars = option === 'reuse' ? [[1800, 1800, 1600, 800], [2200, 2200, 1200, 400], [1500, 1500, 1500, 1500], [2000, 1800, 1800, 400]] : [[2200, 1800, 1600, 400], [2200, 2000, 1500, 300], [1800, 1800, 1500, 900], [1500, 1200, 800, 2500]]
  const isApproved = !!approved[`${projectId}-${option}`]
  const progress = Math.round(project.done / project.doors * 100)
  return <div className="production-workspace">
    <div className="fabrication-heading"><div><h1>Xưởng sản xuất</h1><p>Tiến độ gia công và kế hoạch cắt theo công trình.</p></div><label className="production-project-picker"><span>Dự án đang xem</span><span><select value={projectId} onChange={event => setProjectId(event.target.value)} aria-label="Chọn dự án sản xuất">{projects.map(p => <option value={p.id} key={p.id}>{p.name}</option>)}</select><ChevronDown size={14} aria-hidden="true" /></span></label></div>
    <div className="fabrication-project-context"><div><span className="fabrication-project-code">{project.id}</span><h2>{project.name}</h2><p>{project.doors} bộ cửa<span>·</span>Xingfa hệ 55<span>·</span>Xám ghi</p></div><div className="fabrication-current"><StatusBadge>{project.stage}</StatusBadge><span>Hạn bàn giao <strong>{project.due}</strong></span></div></div>
    {!canPlan ? <section className="fabrication-blocked" aria-labelledby="blocked-plan-heading"><div className="fabrication-lock-symbol"><LockKeyhole size={27} aria-hidden="true" /></div><h2 id="blocked-plan-heading">Chờ xác nhận báo giá</h2><p>Dự án chưa đủ điều kiện lập sơ đồ cắt. Chủ xưởng cần xác nhận khách đã đồng ý và đặt cọc.</p><ol><li><Check size={15} aria-hidden="true" />Thông tin công trình mẫu</li><li><LockKeyhole size={15} aria-hidden="true" />Xác nhận báo giá và đặt cọc</li><li><LockKeyhole size={15} aria-hidden="true" />Lập và duyệt kế hoạch cắt</li></ol><p className="production-boundary">Đây là trạng thái minh họa; điều kiện thực tế phải do máy chủ kiểm tra.</p><Link className="secondary-button" to="/projects">Xem công trình<ArrowRight size={15} aria-hidden="true" /></Link></section> : <div className="fabrication-layout">
      <div className="fabrication-main">
        <section className="fabrication-overview" aria-labelledby="fabrication-progress-heading"><div className="fabrication-section-title"><div><h2 id="fabrication-progress-heading">Tiến độ gia công</h2><p>Công đoạn hiện tại theo dữ liệu dự án mẫu.</p></div><span className="fabrication-completion"><strong>{project.done}<span> / {project.doors}</span></strong><small>bộ cửa hoàn thành · {progress}%</small></span></div><ProductionProgress stage={project.stage} /><p className="fabrication-stage-note">Mốc tiến trình mô tả thứ tự công đoạn, không thay thế kết quả kiểm tra QC.</p></section>
        <section className="fabrication-cutting" aria-labelledby="cutting-plan-heading"><div className="fabrication-section-title"><div><h2 id="cutting-plan-heading">Kế hoạch cắt</h2><p>Thanh khung bao · Xingfa 55 · Cây tiêu chuẩn 6.000 mm</p></div><span className="plan-version"><GitBranch size={14} aria-hidden="true" />Phiên bản 01 · Mẫu</span></div><div className="cutting-option-toolbar"><div className="segmented-control" role="group" aria-label="Phương án cắt"><button aria-pressed={option === 'reuse'} onClick={() => setOption('reuse')}>Ưu tiên nhôm thừa</button><button aria-pressed={option === 'new'} onClick={() => setOption('new')}>Chỉ dùng cây mới</button></div><div className="cut-plan-legend"><span><i aria-hidden="true" />Đoạn cần cắt</span><span><i aria-hidden="true" />Phần dư</span></div></div><p className="cutting-option-description">{option === 'reuse' ? 'Phương án A · Tận dụng nhôm thừa, giữ lại phần dư đủ chiều dài.' : 'Phương án B · Đối chiếu cách xếp thanh trên cây nhôm mới tiêu chuẩn.'}</p><CuttingPlanDiagram bars={bars} option={option} /><p className="production-boundary"><Info size={16} aria-hidden="true" /><span>Sơ đồ tĩnh dùng để review cách hiển thị, chưa chạy thuật toán tối ưu và chưa tính hao hụt lưỡi cưa. Không dùng để thi công.</span></p></section>
      </div>
      <aside className="fabrication-context" aria-label="Phê duyệt kế hoạch và thông tin QR">
        <section className="plan-approval" aria-labelledby="approval-heading"><div className="production-context-label"><GitBranch size={15} aria-hidden="true" />Kế hoạch đang xem</div><h2 id="approval-heading">{option === 'reuse' ? 'Ưu tiên nhôm thừa' : 'Chỉ dùng cây mới'}</h2><p>{option === 'reuse' ? 'So sánh theo hướng tận dụng đoạn có sẵn trước khi dùng cây mới.' : 'Phương án đối chiếu trên nguồn cây nhôm mới.'}</p><dl><div><dt>Số cây minh họa</dt><dd>{bars.length} cây</dd></div><div><dt>Chiều dài chuẩn</dt><dd>6.000 mm</dd></div><div><dt>Phiên bản</dt><dd>01 · Mẫu</dd></div></dl><div className={`approval-state ${isApproved ? 'approved' : ''}`} role="status"><span>{isApproved ? <CircleCheck size={16} aria-hidden="true" /> : <i className="approval-pending-dot" aria-hidden="true" />}</span>{isApproved ? 'Đã duyệt mẫu' : 'Chờ duyệt mẫu'}</div><button className="primary-button" disabled={isApproved} onClick={() => { setApproved({ ...approved, [`${projectId}-${option}`]: true }); notify('Đã duyệt phương án trong bản xem trước. Chưa giữ chỗ hay xuất vật tư thật.') }}><CircleCheck size={16} aria-hidden="true" />{isApproved ? 'Đã duyệt phương án mẫu' : 'Duyệt phương án mẫu'}</button><small>Chỉ ghi nhận trong phiên xem trước, chưa giữ chỗ hoặc xuất vật tư.</small></section>
        <section className="production-qr" aria-labelledby="qr-information-heading"><div className="production-context-label"><QrCode size={17} aria-hidden="true" />Nhãn & QR</div><h2 id="qr-information-heading">Chưa tích hợp dữ liệu QR</h2><p>Prototype hiện chưa có mã tem hoặc trạng thái quét theo thanh nhôm và bộ cửa.</p><span className="qr-scope-label">Chỉ xem kế hoạch minh họa</span></section>
      </aside>
    </div>}
  </div>
}

