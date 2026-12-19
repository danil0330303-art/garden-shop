import { Link } from 'react-router-dom'
import s from './SectionHeading.module.css'

export default function SectionHeading({ title, to, label, main = false }) {
  const Heading = main ? 'h1' : 'h2'
  return (
    <div className={s.row}>
      <Heading>{title}</Heading>
      <span />
      <Link to={to}>{label}</Link>
    </div>
  )
}
