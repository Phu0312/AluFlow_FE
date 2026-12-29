import { useState } from 'react'
import { Info, RotateCcw, Save, Settings2 } from 'lucide-react'
import { useOutletContext } from 'react-router'
import '@/features/workshop/components/preferences-workspace.css'

const INITIAL_PREFERENCES = {
  workshop: 'Xưởng nhôm Minh Phát',
  unit: 'mm',
  kerf90: '3',
  kerf45: '4.2',
  showUnits: true,
}

function validateWorkshop(value) {
  const trimmed = value.trim()
  if (trimmed.length >= 1 && value.length <= 100) return ''
  return 'Vui lòng nhập tên xưởng (tối đa 100 ký tự).'
}

function validateKerf(raw, hasBadInput) {
  if (hasBadInput || raw.trim() === '') return 'Vui lòng nhập thông số từ 0 đến 20 mm.'
  const num = Number(raw)
  if (!Number.isFinite(num) || num < 0 || num > 20) return 'Giá trị phải nằm trong khoảng 0–20 mm.'
  if (Math.abs(num * 10 - Math.round(num * 10)) >= 1e-6) return 'Bước nhập hợp lệ là 0,1 mm (ví dụ: 3 hoặc 4,2).'
  return ''
}

export default function SettingsPage() {
  const { notify } = useOutletContext()
  const [values, setValues] = useState(INITIAL_PREFERENCES)
  const [badInput, setBadInput] = useState({ kerf90: false, kerf45: false })

  const errors = {
    workshop: validateWorkshop(values.workshop),
    kerf90: validateKerf(values.kerf90, badInput.kerf90),
    kerf45: validateKerf(values.kerf45, badInput.kerf45),
  }
  const isValid = !errors.workshop && !errors.kerf90 && !errors.kerf45
  const isDirty = (
    values.workshop !== INITIAL_PREFERENCES.workshop
    || values.unit !== INITIAL_PREFERENCES.unit
    || values.kerf90 !== INITIAL_PREFERENCES.kerf90
    || values.kerf45 !== INITIAL_PREFERENCES.kerf45
    || values.showUnits !== INITIAL_PREFERENCES.showUnits
    || badInput.kerf90
    || badInput.kerf45
  )

  function handleReset() {
    setValues(INITIAL_PREFERENCES)
    setBadInput({ kerf90: false, kerf45: false })
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!isValid) return
    setValues(prev => ({ ...prev, workshop: prev.workshop.trim() }))
    notify('Đã ghi nhận lựa chọn trong giao diện mẫu. Chưa lưu cấu hình máy chủ.')
  }

  return (
    <div className="preferences-workspace">
      <header className="preferences-heading">
        <div>
          <h1>Cài đặt xưởng</h1>
          <p>Những tiêu chuẩn nhỏ, tạo nên độ chính xác lớn.</p>
        </div>
        <span>
          <Settings2 size={16} aria-hidden="true" />
          Cấu hình minh họa
        </span>
      </header>

      <div className="preferences-preview-note">
        <Info size={17} aria-hidden="true" />
        <p>Các lựa chọn chỉ nằm trong biểu mẫu xem trước, chưa lưu lên máy chủ hoặc áp dụng cho các màn hình khác.</p>
      </div>

      <form className="preferences-form" aria-label="Lựa chọn cấu hình xưởng mẫu" onSubmit={handleSubmit}>
        <section className="preference-group" aria-labelledby="preference-workspace-title">
          <div className="preference-group-description">
            <h2 id="preference-workspace-title">Thông tin không gian làm việc</h2>
            <p>Nhận diện xưởng trên các màn hình quản lý.</p>
          </div>
          <div className="preference-fields">
            <label className="field-label">
              Tên xưởng
              <input
                name="workshop"
                required
                maxLength={100}
                value={values.workshop}
                onChange={event => setValues(prev => ({ ...prev, workshop: event.target.value }))}
                aria-invalid={Boolean(errors.workshop)}
                aria-describedby={errors.workshop ? 'preference-workshop-error' : undefined}
              />
              {errors.workshop && (
                <small className="preference-field-error" id="preference-workshop-error" role="alert">
                  {errors.workshop}
                </small>
              )}
            </label>
            <label className="field-label">
              Đơn vị kích thước
              <select
                name="unit"
                value={values.unit}
                onChange={event => setValues(prev => ({ ...prev, unit: event.target.value }))}
              >
                <option value="mm">Milimét (mm)</option>
              </select>
            </label>
          </div>
        </section>

        <section className="preference-group" aria-labelledby="preference-cutting-title">
          <div className="preference-group-description">
            <h2 id="preference-cutting-title">Thông số cắt mẫu</h2>
            <p>Giá trị tham khảo từ đặc tả; cần hiệu chuẩn theo thiết bị thực tế.</p>
          </div>
          <div className="preference-fields">
            <label className="field-label">
              Hao hụt lưỡi cưa góc 90° (mm)
              <input
                name="kerf90"
                required
                type="number"
                inputMode="decimal"
                min="0"
                max="20"
                step="0.1"
                value={values.kerf90}
                onChange={event => {
                  const hasBad = event.target.validity.badInput
                  const next = event.target.value
                  setBadInput(prev => ({ ...prev, kerf90: hasBad }))
                  setValues(prev => ({ ...prev, kerf90: next }))
                }}
                aria-invalid={Boolean(errors.kerf90)}
                aria-describedby={errors.kerf90 ? 'preference-kerf90-error preference-cutting-range' : 'preference-cutting-range'}
              />
              {errors.kerf90 && (
                <small className="preference-field-error" id="preference-kerf90-error" role="alert">
                  {errors.kerf90}
                </small>
              )}
            </label>
            <label className="field-label">
              Hao hụt lưỡi cưa góc 45° (mm)
              <input
                name="kerf45"
                required
                type="number"
                inputMode="decimal"
                min="0"
                max="20"
                step="0.1"
                value={values.kerf45}
                onChange={event => {
                  const hasBad = event.target.validity.badInput
                  const next = event.target.value
                  setBadInput(prev => ({ ...prev, kerf45: hasBad }))
                  setValues(prev => ({ ...prev, kerf45: next }))
                }}
                aria-invalid={Boolean(errors.kerf45)}
                aria-describedby={errors.kerf45 ? 'preference-kerf45-error preference-cutting-range' : 'preference-cutting-range'}
              />
              {errors.kerf45 && (
                <small className="preference-field-error" id="preference-kerf45-error" role="alert">
                  {errors.kerf45}
                </small>
              )}
            </label>
            <p className="preference-field-help" id="preference-cutting-range">
              Khoảng nhập mẫu: 0–20 mm · Bước 0,1 mm.
            </p>
          </div>
        </section>

        <section className="preference-group" aria-labelledby="preference-interface-title">
          <div className="preference-group-description">
            <h2 id="preference-interface-title">Trải nghiệm giao diện</h2>
            <p>Cách trình bày đơn vị và chuyển động.</p>
          </div>
          <div className="preference-interface">
            <label className="preference-checkbox">
              <input
                name="showUnits"
                type="checkbox"
                checked={values.showUnits}
                onChange={event => setValues(prev => ({ ...prev, showUnits: event.target.checked }))}
              />
              <span>Hiển thị đơn vị bên cạnh kích thước và số lượng</span>
            </label>
            <p>
              Giao diện tôn trọng thiết lập giảm chuyển động của thiết bị. Vai trò, máy in QR và nhật ký hệ thống sẽ được kết nối ở giai đoạn API.
            </p>
          </div>
        </section>

        <div className="preferences-save">
          <p>Chỉ ghi nhận trong giao diện mẫu, chưa lưu cấu hình máy chủ.</p>
          <div className="preferences-save-actions">
            <button type="button" className="secondary-button" disabled={!isDirty} onClick={handleReset}>
              <RotateCcw size={15} aria-hidden="true" />
              Đặt lại mặc định
            </button>
            <button type="submit" className="primary-button" disabled={!isValid}>
              <Save size={16} aria-hidden="true" />
              Lưu lựa chọn mẫu
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
