import { SITE } from '../config'

// A quiet header: the group's name and a short in-page menu. On small screens
// the menu sits below the name and wraps. No dropdowns, no JavaScript. Booking
// lives with each group in the Singing Circles section, since there is more
// than one.
const LINKS = [
  { href: '#circles', label: 'Singing circles' },
  { href: '#about', label: 'About me' },
  { href: '#faq', label: 'Questions' },
  { href: '#contact', label: 'Contact' },
]

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__name" href="#top">
          <img className="site-header__mark" src="/images/bird-mark.png" alt="" />
          {SITE.name}
        </a>

        <nav className="site-header__nav" aria-label="Menu">
          <ul>
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
