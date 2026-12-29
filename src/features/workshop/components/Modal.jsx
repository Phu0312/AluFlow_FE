import { useEffect, useRef, useId } from 'react'
import { X } from 'lucide-react'

export default function Modal({ title, onClose, children, wide = false, variant = 'dialog' }) {
  const ref = useRef(null)
  const titleId = useId()
  const opener = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    if (!opener.current) opener.current = document.activeElement
    if (!dialog.open) dialog.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous; if (!dialog.isConnected) opener.current?.focus() }
  }, [])
  return <dialog ref={ref} className={`workshop-modal ${wide ? 'wide' : ''} ${variant === 'inspector' ? 'inspector-sheet' : ''}`} aria-labelledby={titleId} onClose={onClose} onCancel={event => { event.preventDefault(); onClose() }} onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); onClose() } }} onClick={event => { if (event.target === ref.current) onClose() }}>
    <div className="modal-header"><h2 id={titleId}>{title}</h2><button className="icon-button" aria-label="Đóng hộp thoại" onClick={onClose}><X size={20} /></button></div>
    <div className="modal-body">{children}</div>
  </dialog>
}
