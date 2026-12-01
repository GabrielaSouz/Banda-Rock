'use client'

import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { useState } from 'react'
import { SectionTitle } from './section-title'

const tracks = ['Eternos Manequins', 'Em Cores', 'Meu Destino']
const spotifySearch = 'https://open.spotify.com/search/Sacrarya'

export function MusicSection() {
  const [playing, setPlaying] = useState<string | null>(null)

  return (
    <section className="music-section" id="musica" aria-labelledby="music-title">
      <div className="page-container music-layout">
        <div className="album-art-wrap">
          <Image src="/images/navina-cover.png" alt="Arte abstrata do EP Navina, com uma esfera eclipsada por uma linha vermelha" width={620} height={620} className="album-art" />
          <span className="album-stamp">EP · 2025</span>
        </div>
        <div className="music-main">
          <SectionTitle eyebrow="Lançamento em destaque" title="Navina EP" id="music-title" />
          <p className="music-copy">Três faixas que revelam um novo capítulo. Uma paisagem sonora entre peso, tensão e recomeço.</p>
          <p className="demo-note">Conteúdo e links de demonstração</p>
          <div className="track-list" aria-label="Faixas do EP">
            {tracks.map((track, index) => (
              <div className="track-row" key={track}>
                <button className="track-play" type="button" aria-label={playing === track ? `Pausar ${track}` : `Reproduzir ${track}`} onClick={() => setPlaying(playing === track ? null : track)}>
                  {playing === track ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                </button>
                <span className="track-number">0{index + 1}</span>
                <span className="track-name">{track}</span>
                {playing === track && <span className="playing-label" role="status">Prévia visual</span>}
                <a href={spotifySearch} target="_blank" rel="noreferrer" aria-label={`Buscar ${track} nas plataformas`}><ArrowUpRight size={15} /></a>
              </div>
            ))}
          </div>
          <div className="platform-links">
            <a className="platform spotify" href={spotifySearch} target="_blank" rel="noreferrer"><span className="platform-dot">≋</span> Spotify <ArrowUpRight size={13} /></a>
            <a className="platform youtube-music" href="https://music.youtube.com/search?q=Sacrarya" target="_blank" rel="noreferrer"><span className="youtube-mark"><Play size={9} fill="currentColor" /></span> YouTube Music <ArrowUpRight size={13} /></a>
            <a className="platform deezer" href="https://www.deezer.com/search/Sacrarya" target="_blank" rel="noreferrer"><span className="deezer-mark">▥</span> Deezer <ArrowUpRight size={13} /></a>
          </div>
        </div>
        <aside className="music-aside">
          <span className="aside-rule" />
          <p>Escute também<br />nossas outras<br />músicas</p>
          <a className="button button-quiet" href={spotifySearch} target="_blank" rel="noreferrer">Ver no Spotify <ArrowRight size={15} /></a>
        </aside>
      </div>
    </section>
  )
}
