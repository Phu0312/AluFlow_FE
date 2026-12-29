// Dữ liệu minh họa để review giao diện; không phải dữ liệu sản xuất.
export const initialProjects = [
  { id: 'DA-2027-012', name: 'Biệt thự Thảo Điền', customer: 'Nguyễn Minh Anh', initials: 'MA', address: 'Thảo Điền, TP. Thủ Đức', doors: 32, done: 24, stage: 'Đang lắp khung', status: 'Đúng tiến độ', due: '18/01/2027', color: 'blue' },
  { id: 'DA-2027-011', name: 'Nhà phố Bình Thạnh', customer: 'Trần Hoàng Nam', initials: 'HN', address: 'Bình Thạnh, TP. Hồ Chí Minh', doors: 18, done: 9, stage: 'Đang cắt', status: 'Cần chú ý', due: '15/01/2027', color: 'purple' },
  { id: 'DA-2027-010', name: 'Văn phòng An Phú', customer: 'Công ty An Phú', initials: 'AP', address: 'An Phú, TP. Thủ Đức', doors: 45, done: 36, stage: 'Đang lắp kính', status: 'Đúng tiến độ', due: '22/01/2027', color: 'teal' },
  { id: 'DA-2027-009', name: 'Căn hộ The Sun Avenue', customer: 'Lê Thanh Hà', initials: 'TH', address: 'Mai Chí Thọ, TP. Thủ Đức', doors: 12, done: 12, stage: 'Sẵn sàng', status: 'Chờ lắp đặt', due: '14/01/2027', color: 'orange' },
  { id: 'DA-2027-008', name: 'Nhà phố Phú Nhuận', customer: 'Phạm Quốc Huy', initials: 'QH', address: 'Phú Nhuận, TP. Hồ Chí Minh', doors: 24, done: 6, stage: 'Đã lên sơ đồ cắt', status: 'Đúng tiến độ', due: '25/01/2027', color: 'pink' },
  { id: 'DA-2027-007', name: 'Showroom Đông Dương', customer: 'Đông Dương Interior', initials: 'DD', address: 'Quận 7, TP. Hồ Chí Minh', doors: 20, done: 0, stage: 'Đã báo giá', status: 'Chờ xác nhận', due: '28/01/2027', color: 'blue' },
]
export const initialMaterials = [
 { id: 'NH-001', name: 'Thanh khung bao Xingfa 55', spec: 'Hệ 55 · Xám ghi · 6.000 mm', category: 'Nhôm', stock: 48, unit: 'cây', min: 20, location: 'Kệ A-01', color: 'blue' },
 { id: 'NH-002', name: 'Thanh cánh Xingfa 55', spec: 'Hệ 55 · Xám ghi · 6.000 mm', category: 'Nhôm', stock: 8, unit: 'cây', min: 15, location: 'Kệ A-02', color: 'purple' },
 { id: 'NH-003', name: 'Thanh đố Xingfa 65', spec: 'Hệ 65 · Đen mờ · 6.000 mm', category: 'Nhôm', stock: 32, unit: 'cây', min: 10, location: 'Kệ A-03', color: 'teal' },
 { id: 'KI-001', name: 'Kính cường lực 8 mm', spec: 'Trong suốt · Đã kiểm tra', category: 'Kính', stock: 26, unit: 'tấm', min: 10, location: 'Kệ B-01', color: 'blue' },
 { id: 'PK-001', name: 'Bản lề 3D Kinlong', spec: 'Màu đen · Phụ kiện cửa mở', category: 'Phụ kiện', stock: 64, unit: 'cái', min: 20, location: 'Kệ C-01', color: 'orange' },
 { id: 'KE-001', name: 'Keo silicone Apollo A500', spec: 'Trung tính · 300 ml', category: 'Vật tư', stock: 6, unit: 'tuýp', min: 12, location: 'Kệ C-03', color: 'pink' },
]
export const initialTasks = [
 { id: 1, title: 'Khảo sát ô cửa tầng 2', project: 'Biệt thự Thảo Điền', person: 'Lê Văn Hùng', initials: 'VH', time: '08:00 – 10:00', kind: 'Khảo sát', state: 'Đang làm' },
 { id: 2, title: 'Cắt nhôm khung bao · 18 bộ', project: 'Nhà phố Bình Thạnh', person: 'Trần Minh Đức', initials: 'MD', time: '08:30 – 11:30', kind: 'Cắt nhôm', state: 'Đang làm' },
 { id: 3, title: 'Kiểm tra khung đợt 1', project: 'Văn phòng An Phú', person: 'Nguyễn Thành Long', initials: 'TL', time: '10:00 – 11:00', kind: 'Kiểm tra QC', state: 'Chưa bắt đầu' },
 { id: 4, title: 'Lắp đặt và bàn giao 12 bộ cửa', project: 'Căn hộ The Sun Avenue', person: 'Phạm Văn Tuấn', initials: 'VT', time: '13:30 – 17:00', kind: 'Lắp đặt', state: 'Chưa bắt đầu' },
 { id: 5, title: 'Nhập kính đợt 2', project: 'Văn phòng An Phú', person: 'Đặng Hoàng Phúc', initials: 'HP', time: '07:00 – 08:00', kind: 'Nhập kho', state: 'Hoàn tất' },
]
export const chartData = [
 { day: 'T2', completed: 18, planned: 24 }, { day: 'T3', completed: 28, planned: 32 },
 { day: 'T4', completed: 23, planned: 30 }, { day: 'T5', completed: 36, planned: 40 },
 { day: 'T6', completed: 31, planned: 42 }, { day: 'T7', completed: 42, planned: 46 },
 { day: 'CN', completed: 35, planned: 40 },
]
export const projectStages = ['Đã khảo sát', 'Đã báo giá', 'Đã xác nhận', 'Đã lên sơ đồ cắt', 'Đang cắt', 'Đang lắp khung', 'Đang lắp kính', 'Sẵn sàng', 'Đã lắp đặt', 'Đã bàn giao']
export function normalizeText(value) { return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase() }
