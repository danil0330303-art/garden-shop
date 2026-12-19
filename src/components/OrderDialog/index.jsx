import { useEffect, useRef } from 'react'
import s from './OrderDialog.module.css'

export default function OrderDialog({ onDismiss }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog ref={ref} className={s.dialog} aria-labelledby="confirmation"
      onCancel={onDismiss} onClick={e => { if (e.target === e.currentTarget) onDismiss() }}>
      <div>
        <button aria-label="Close" onClick={onDismiss}>×</button>
        <h2 id="confirmation">Congratulations!</h2>
        <p>Your order has been successfully placed on the website.</p>
        <p>A manager will contact you shortly<br />to confirm your order.</p>
      </div>
    </dialog>
  )
}
