import { useState } from 'react'
import { Link } from 'react-router'
import { Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { chartData } from '@/features/workshop/utils/demo-data'

export default function ProductionTrend() {
  const [period, setPeriod] = useState('week')
  const data = period === 'week' ? chartData : chartData.slice(0, 6)
  return <section className="dashboard-trend" aria-labelledby="production-trend-heading">
    <div className="dashboard-section-heading"><h2 id="production-trend-heading">Nhịp sản xuất trong tuần</h2><label className="trend-period"><span className="sr-only">Khoảng thời gian biểu đồ</span><select value={period} onChange={event => setPeriod(event.target.value)}><option value="week">Tuần này</option><option value="workdays">Ngày làm việc</option></select><ChevronDown size={12} aria-hidden="true" /></label></div>
    <div className="trend-legend"><span><i className="stage-dot" aria-hidden="true" />Hoàn thành</span><span><i className="stage-dot planned-dot" aria-hidden="true" />Kế hoạch</span><span>Đơn vị: bộ cửa · Dữ liệu mẫu</span></div>
    <div className="dashboard-chart" role="img" aria-label="Biểu đồ so sánh số bộ cửa hoàn thành và kế hoạch; số liệu đầy đủ ở bảng bên dưới">
      <ResponsiveContainer width="100%" height="100%"><LineChart data={data} margin={{ top: 8, right: 12, left: -24, bottom: 0 }} accessibilityLayer>
        <CartesianGrid vertical={false} stroke="var(--workspace-separator)" strokeDasharray="3 5" />
        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'var(--workspace-secondary)', fontSize: 12 }} dy={7} />
        <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--workspace-secondary)', fontSize: 11 }} domain={[0, 60]} ticks={[0, 30, 60]} />
        <Tooltip contentStyle={{ border: '1px solid var(--workspace-border)', borderRadius: 8, fontSize: 13, background: 'var(--workspace-canvas)', color: 'var(--workspace-text)' }} formatter={(value, name) => [`${value} bộ`, name === 'completed' ? 'Hoàn thành' : 'Kế hoạch']} labelFormatter={label => `Ngày ${label}`} />
        <Line type="linear" dataKey="planned" stroke="var(--workspace-chart-plan)" strokeWidth={1.5} strokeDasharray="4 5" dot={false} isAnimationActive={false} />
        <Line type="linear" dataKey="completed" stroke="var(--workspace-accent)" strokeWidth={2} dot={false} activeDot={{ r: 4 }} isAnimationActive={false} />
      </LineChart></ResponsiveContainer>
    </div>
    <div className="trend-footer"><details><summary>Xem số liệu biểu đồ</summary><table><caption className="sr-only">Số bộ cửa theo ngày</caption><thead><tr><th scope="col">Ngày</th><th scope="col">Hoàn thành</th><th scope="col">Kế hoạch</th></tr></thead><tbody>{data.map(row => <tr key={row.day}><th scope="row">{row.day}</th><td>{row.completed}</td><td>{row.planned}</td></tr>)}</tbody></table></details><Link to="/reports">Xem báo cáo<ArrowRight size={14} aria-hidden="true" /></Link></div>
  </section>
}
