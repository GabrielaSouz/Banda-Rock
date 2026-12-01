'use client'

import { Camera, Menu, Music2, Video, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const navItems = [
  ['Início', '#inicio'],
  ['A banda', '#banda'],
  ['Música', '#musica'],
  ['Agenda', '#agenda'],
  ['Galeria', '#galeria'],
  ['Contato', '#contato'],
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <a className="wordmark wordmark-small" href="#inicio" aria-label="Sacrarya — início">
        SACRARYA
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id="site-navigation" className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Navegação principal">
        {navItems.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
      </nav>
      <div className="header-socials" aria-label="Redes sociais">
        <a href="https://open.spotify.com/search/Sacrarya" target="_blank" rel="noreferrer" aria-label="Sacrarya no Spotify"><Music2 /></a>
        <a href="https://www.youtube.com/results?search_query=Sacrarya" target="_blank" rel="noreferrer" aria-label="Sacrarya no YouTube"><Video /></a>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Camera /></a>
      </div>
    </header>
  )
}
