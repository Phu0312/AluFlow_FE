export default function CuttingPlanDiagram({ bars, option }) {
  return <>
    <div className="cut-plan-region" role="region" aria-label="Sơ đồ minh họa cắt nhôm; có thể cuộn ngang trên màn hình hẹp" tabIndex={0}>
      <div className="cut-plan-canvas"><div className="cut-plan-scale"><span>0</span><span>1.500</span><span>3.000</span><span>4.500</span><span>6.000 mm</span></div>
        {bars.map((segments, index) => <div className="cut-plan-line" key={`${option}-${index}`}>
          <div className="cut-plan-label"><strong>Cây {String(index + 1).padStart(2, '0')}</strong><small>{option === 'reuse' && index === 3 ? 'Nhôm thừa · Kệ A-04' : 'Cây mới · Kệ A-01'}</small></div>
          <div className="cut-plan-bar" aria-label={`Cây ${index + 1}: ${segments.map((length, j) => `${length} mm${j === segments.length - 1 ? ' phần dư' : ''}`).join(', ')}`}>
            {segments.map((length, j) => <div key={j} className={j === segments.length - 1 ? 'cut-plan-remainder' : ''} style={{ flex: length }}><strong>{length.toLocaleString('vi-VN')}</strong><small>{j === segments.length - 1 ? 'Dư' : `C${index + 1}-${j + 1}`}</small></div>)}
          </div>
        </div>)}
      </div>
    </div>
    <details className="cut-plan-data"><summary>Xem số liệu từng cây</summary><div className="cut-plan-data-scroll"><table><caption className="sr-only">Số liệu sơ đồ cắt minh họa, chưa tính hao hụt lưỡi cưa</caption><thead><tr><th scope="col">Cây</th><th scope="col">Các đoạn cần cắt (mm)</th><th scope="col">Phần dư (mm)</th></tr></thead><tbody>{bars.map((segments, index) => <tr key={index}><th scope="row">{String(index + 1).padStart(2, '0')}</th><td>{segments.slice(0, -1).map(length => length.toLocaleString('vi-VN')).join(' · ')}</td><td>{segments.at(-1).toLocaleString('vi-VN')}</td></tr>)}</tbody></table></div></details>
  </>
}
