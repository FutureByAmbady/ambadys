import { useState } from 'react'
import Icon from './Icon'

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Ambady S home">AMBADY<span>.S</span></a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <a className="nav-cta" href="#contact">Contact Me</a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsOpen((open) => !open)}
        >
          <Icon name={isOpen ? 'close' : 'menu'} />
        </button>
      </div>
      <nav id="mobile-navigation" className={`mobile-nav ${isOpen ? 'is-open' : ''}`} aria-label="Mobile navigation">
        <div className="container mobile-nav-inner">
          {links.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="mobile-nav-cta" href="#contact" onClick={closeMenu}>Contact Me <Icon name="arrow" /></a>
        </div>
      </nav>
    </header>
  )
}
