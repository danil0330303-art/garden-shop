import { useState } from 'react'
import { useForm } from 'react-hook-form'
import s from './ContactForm.module.css'

const fields = [
  { key: 'name', label: 'Name', type: 'text', rules: {
    validate: v => v.trim().length >= 2 || 'Enter at least two characters.'
  } },
  { key: 'phone', label: 'Phone number', type: 'tel', rules: {
    validate: v => (/^\+?[\d\s()-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, ''))) || 'Enter a valid phone number.'
  } },
  { key: 'email', label: 'Email', type: 'email', rules: {
    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address.' }
  } }
]

export default function ContactForm({ discount = false, onSend }) {
  const { register, handleSubmit, setError, reset, formState: { errors, isSubmitting } } = useForm()
  const [success, setSuccess] = useState(false)
  const prefix = discount ? 'sale-' : 'order-'

  async function submit(data) {
    try {
      await onSend(data)
      reset()
      setSuccess(true)
    } catch {
      setError('root.server', { message: 'Could not send your request. Please try again.' })
    }
  }

  return (
    <form className={s.form + (discount ? ' ' + s.discount : '')} onSubmit={handleSubmit(submit)} noValidate>
      {fields.map(({ key, label, type, rules }) => (
        <div key={key}>
          <input type={type} placeholder={label} aria-label={label} maxLength={100}
            autoComplete={key === 'name' ? 'name' : type} disabled={success || isSubmitting}
            aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? prefix + key : undefined}
            {...register(key, { required: 'This field is required.', setValueAs: v => v?.trim(), ...rules })} />
          {errors[key] && <p role="alert" id={prefix + key}>{errors[key].message}</p>}
        </div>
      ))}
      {errors.root?.server && <p role="alert">{errors.root.server.message}</p>}
      <button className="button" type="submit" disabled={success || isSubmitting} aria-live="polite">
        {isSubmitting ? 'Sending…' : success
          ? (discount ? 'Request sent' : 'The Order is Placed')
          : (discount ? 'Get a discount' : 'Order')}
      </button>
    </form>
  )
}
