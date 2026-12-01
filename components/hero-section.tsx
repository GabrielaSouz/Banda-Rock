import Image from 'next/image'
import { ArrowDown, ArrowRight, CalendarDays, Play } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <Image className="hero-image" src="/images/sacrarya-live.png" alt="Banda de metal ao vivo em um palco envolto em fumaça e luzes" fill priority sizes="100vw" />
      <div className="hero-scrim" />
      <div className="hero-content page-container">
        <p className="eyebrow"><span /> Modern metal <i /> Limeira, Brasil</p>
        <h1 className="hero-wordmark" id="hero-title">SACRARYA</h1>
        <p className="hero-tagline">O peso de recomeçar.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#musica"><Play size={15} fill="currentColor" /> Ouça nossa música</a>
          <a className="button button-outline" href="#agenda"><CalendarDays size={17} /> Próximos shows</a>
        </div>
      </div>
      <a className="scroll-cue" href="#agenda" aria-label="Rolar até próximos shows"><ArrowDown /></a>
      <div className="hero-caption"><span>Ao vivo · Limeira, SP</span><span>01 / 06</span></div>
      <a className="hero-quiet-link" href="#banda"><span>Conheça a banda</span><ArrowRight size={14} /></a>
    </section>
  )
}
