import { useOutletContext } from 'react-router'
import { ChartNoAxesCombined, Info } from 'lucide-react'
import '@/features/workshop/components/reports-workspace.css'

export default function ReportsPage() {
  const { projects } = useOutletContext()
  const total = projects.reduce((sum, p) => sum + p.doors, 0)
  const done = projects.reduce((sum, p) => sum + p.done, 0)
  const remainingTotal = Math.max(0, total - done)
  const overallPercent = total > 0 ? Math.round((done / total) * 100) : 0

  return (
    <div className="reports-workspace">
      <header className="reports-heading">
        <div>
          <h1>Báo cáo xưởng</h1>
          <p>Nhìn rõ tiến độ, chủ động kế hoạch tiếp theo.</p>
        </div>
        <span>
          <ChartNoAxesCombined size={16} aria-hidden="true" />
          Tổng hợp dữ liệu mẫu
        </span>
      </header>

      <section className="report-overview" aria-labelledby="report-overview-title">
        <div className="report-overview-heading">
          <div>
            <h2 id="report-overview-title">Tiến độ toàn xưởng</h2>
            <p>{projects.length} công trình · Tổng {total} bộ cửa</p>
          </div>
          <span className="report-overall-percentage">
            <strong>{overallPercent}<small>%</small></strong>
            <span>Đã hoàn thành</span>
          </span>
        </div>
        <progress value={done} max={total || 1} aria-label="Tiến độ hoàn thành toàn xưởng" />
        <div className="report-overview-legend">
          <span><i aria-hidden="true" />Hoàn thành<strong>{done} bộ cửa</strong></span>
          <span><i aria-hidden="true" />Còn lại<strong>{remainingTotal} bộ cửa</strong></span>
        </div>
      </section>

      <section className="report-project-register" aria-labelledby="report-project-title">
        <div className="report-register-heading">
          <h2 id="report-project-title">Tiến độ theo dự án</h2>
          <span>Đơn vị: bộ cửa</span>
        </div>
        <div className="report-data-scroll">
          <table className="report-data-table" role="table">
            <caption className="sr-only">
              Tiến độ dự án mẫu và tổng toàn xưởng. Tỷ lệ toàn xưởng tính theo tổng số bộ cửa.
            </caption>
            <thead role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">Dự án</th>
                <th scope="col" role="columnheader">Tổng cửa</th>
                <th scope="col" role="columnheader">Hoàn thành</th>
                <th scope="col" role="columnheader">Còn lại</th>
                <th scope="col" role="columnheader">Tiến độ</th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {projects.map(p => {
                const remaining = Math.max(0, p.doors - p.done)
                const percent = p.doors > 0 ? Math.round((p.done / p.doors) * 100) : 0
                const isComplete = p.doors > 0 && p.done >= p.doors
                return (
                  <tr key={p.id} role="row">
                    <th scope="row" role="rowheader">
                      <strong>{p.name}</strong>
                      <small>{p.id}</small>
                    </th>
                    <td role="cell">
                      <span className="report-mobile-label" aria-hidden="true">Tổng cửa</span>
                      {p.doors}
                    </td>
                    <td role="cell">
                      <span className="report-mobile-label" aria-hidden="true">Hoàn thành</span>
                      {p.done}
                    </td>
                    <td role="cell">
                      <span className="report-mobile-label" aria-hidden="true">Còn lại</span>
                      {remaining}
                    </td>
                    <td role="cell" className={`report-row-progress ${isComplete ? 'report-row-complete' : ''}`}>
                      <span className="report-mobile-label" aria-hidden="true">Tiến độ</span>
                      <strong>{percent}%</strong>
                      <progress value={p.done} max={p.doors || 1} aria-label={`Tiến độ ${p.name}`} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot role="rowgroup">
              <tr role="row">
                <th scope="row" role="rowheader">Tổng toàn xưởng</th>
                <td role="cell">
                  <span className="report-mobile-label" aria-hidden="true">Tổng cửa</span>
                  {total}
                </td>
                <td role="cell">
                  <span className="report-mobile-label" aria-hidden="true">Hoàn thành</span>
                  {done}
                </td>
                <td role="cell">
                  <span className="report-mobile-label" aria-hidden="true">Còn lại</span>
                  {remainingTotal}
                </td>
                <td role="cell">
                  <span className="report-mobile-label" aria-hidden="true">Tiến độ</span>
                  <strong>{overallPercent}%</strong>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="report-calculation-note">
          Tỷ lệ toàn xưởng tính trên tổng bộ cửa, không lấy trung bình tỷ lệ của các dự án.
        </p>
      </section>

      <section className="report-data-scope" aria-labelledby="report-scope-title">
        <Info size={19} aria-hidden="true" />
        <div>
          <h2 id="report-scope-title">Phạm vi số liệu</h2>
          <p>
            Báo cáo vật tư đã dùng, tỷ lệ hao hụt, nhôm thừa tái sử dụng và số lần làm lại cần dữ liệu sản xuất thật. Bản này chưa tính hoặc tạo số liệu cho các chỉ tiêu đó.
          </p>
        </div>
      </section>
    </div>
  )
}
