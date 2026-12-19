import { SITE } from '../config'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer className="site-footer">
      <p className="site-footer__line">
        {SITE.name} - community singing circles
      </p>
      <SocialLinks className="site-footer__social" />
    </footer>
  )
}
