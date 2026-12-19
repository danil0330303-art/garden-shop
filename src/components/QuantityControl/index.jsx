import { maxQuantity } from '../../utils/cart'
import s from './QuantityControl.module.css'

export default function QuantityControl({ value, onChange, disabled = false }) {
  return (
    <div role="group" aria-label="Quantity" className={s.control}>
      <button disabled={disabled || value <= 1} onClick={() => onChange(value - 1)} aria-label="Decrease quantity">−</button>
      <output>{value}</output>
      <button disabled={disabled || value >= maxQuantity} onClick={() => onChange(value + 1)} aria-label="Increase quantity">+</button>
    </div>
  )
}
