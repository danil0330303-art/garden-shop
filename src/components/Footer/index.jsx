import map from '../../assets/location.png'
import whatsapp from '../../assets/whatsapp.svg'
import s from './Footer.module.css'

const locationUrl = 'https://www.google.com/maps/search/?api=1&query=IThub+College+Dubininskaya+96+Moscow'

export default function Footer() {
  return (
    <footer className={'container ' + s.footer}>
      <h2>Contact</h2>
      <div className={s.grid}>
        <div><p>Phone</p><a href="tel:+74993506604">+7 (499) 350-66-04</a></div>
        <div>
          <p>Socials</p>
          <div className={s.socials}>
            <a href="https://www.instagram.com/ithub_college/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
                <rect x="3" y="3" width="38" height="38" rx="10" fill="currentColor"/>
                <circle cx="22" cy="22" r="8" fill="#f1f3f4"/><circle cx="32" cy="12" r="2.5" fill="#f1f3f4"/>
              </svg>
            </a>
            <a href="https://wa.me/74993506604" target="_blank" rel="noreferrer"><img src={whatsapp} alt="WhatsApp" /></a>
          </div>
        </div>
        <div><p>Address</p><a href={locationUrl} target="_blank" rel="noreferrer">Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</a></div>
        <div><p>Working Hours</p>24 hours a day</div>
      </div>
      <a href={locationUrl} target="_blank" rel="noreferrer">
        <img className={s.map} loading="lazy" src={map} alt="Open the map at Dubininskaya Ulitsa, 96" />
      </a>
    </footer>
  )
}
