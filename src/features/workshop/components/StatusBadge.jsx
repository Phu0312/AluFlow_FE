export default function StatusBadge({ children, tone }) {
  const resolved = tone || (/chú ý|thiếu|chờ|Chưa/i.test(String(children)) ? 'warning' : /xong|hoàn|sẵn|đúng|đạt|khả dụng/i.test(String(children)) ? 'success' : 'info')
  return <span className={`status-badge ${resolved}`}><span aria-hidden="true" />{children}</span>
}
