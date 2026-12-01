import { Camera, Music2, Video } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-layout">
        <a className="wordmark footer-wordmark" href="#inicio" aria-label="Sacrarya — voltar ao início">SACRARYA</a>
        <p className="footer-motto">Música <i /> Arte <i /> Atitude</p>
        <div className="footer-meta"><div className="footer-socials"><a href="https://open.spotify.com/search/Sacrarya" target="_blank" rel="noreferrer" aria-label="Spotify"><Music2 /></a><a href="https://www.youtube.com/results?search_query=Sacrarya" target="_blank" rel="noreferrer" aria-label="YouTube"><Video /></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Camera /></a></div><small>© 2025 Sacrarya. Todos os direitos reservados.</small></div>
      </div>
    </footer>
  )
}
