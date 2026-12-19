import { SITE, SOCIAL } from '../config'

export default function Footer() {
  const socials = [
    SOCIAL.instagram && { label: 'Instagram', href: SOCIAL.instagram },
    SOCIAL.facebook && { label: 'Facebook', href: SOCIAL.facebook },
  ].filter(Boolean)

  return (
    <footer className="site-footer">
      <p className="site-footer__line">
        {SITE.name} - community singing circles
      </p>
      {socials.length > 0 && (
        <ul className="site-footer__social">
          {socials.map(({ label, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </footer>
  )
}
