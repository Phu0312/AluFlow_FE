const checks = [
  { category: 'Nhôm', title: 'Nhôm', items: ['Đối chiếu hệ nhôm, loại thanh, màu và chiều dài.', 'Kiểm tra độ thẳng, biến dạng và bề mặt thanh.'] },
  { category: 'Kính', title: 'Kính', items: ['Đối chiếu loại kính, độ dày và kích thước đặt hàng.', 'Kiểm tra nứt, mẻ cạnh và lỗi bề mặt trước khi sử dụng.'] },
  { category: 'Phụ kiện', title: 'Phụ kiện & vật tư', items: ['Đối chiếu mã, chủng loại, quy cách và số lượng.', 'Kiểm tra tình trạng, bao bì và hạn dùng nếu có.'] },
]

export default function IncomingMaterialGuide({ category, compact = false }) {
  const groups = category ? checks.filter(group => group.category === (['Nhôm', 'Kính'].includes(category) ? category : 'Phụ kiện')) : checks
  return <div className={`incoming-guide ${compact ? 'incoming-guide-compact' : ''}`}>{groups.map(group => <div className="incoming-guide-group" key={group.category}>{!compact && <h3>{group.title}</h3>}<ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div>
}
