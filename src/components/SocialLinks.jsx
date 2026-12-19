import { SITE, SOCIAL } from '../config'

// The social links from src/config.js, used in About me, Get in touch and the
// footer. Instagram shows as its familiar icon (the camera on the colourful
// square); Facebook, if added, shows as a plain text link. Empty links are
// hidden.
export default function SocialLinks({ className = '' }) {
  const socials = [
    SOCIAL.instagram && { key: 'instagram', href: SOCIAL.instagram },
    SOCIAL.facebook && { key: 'facebook', href: SOCIAL.facebook },
  ].filter(Boolean)

  if (socials.length === 0) return null

  return (
    <ul className={`social ${className}`.trim()}>
      {socials.map(({ key, href }) => (
        <li key={key}>
          {key === 'instagram' ? (
            <a
              className="social__instagram"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${SITE.name} on Instagram`}
              title="Instagram"
            >
              <InstagramIcon />
            </a>
          ) : (
            <a href={href} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}

// The Instagram glyph in white; the colourful background is the link's own
// CSS gradient (see .social__instagram in global.css).
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect
        x="4.5"
        y="4.5"
        width="15"
        height="15"
        rx="4.2"
        fill="none"
        stroke="#fff"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="3.4" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="16.4" cy="7.6" r="1.1" fill="#fff" />
    </svg>
  )
}
