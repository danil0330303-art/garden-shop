import { Link } from 'react-router-dom'
import cactus from '../../assets/cactus.png'
import s from './NotFoundPage.module.css'

export default function NotFoundPage() {
  return (
    <div className={'container ' + s.page}>
      <img src={cactus} alt="404" />
      <h1>Page Not Found</h1>
      <p>We’re sorry, the page you requested could not be found.<br />Please go back to the homepage.</p>
      <Link to="/" className="button">Go Home</Link>
    </div>
  )
}
