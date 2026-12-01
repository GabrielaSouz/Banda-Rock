'use client'

import Image from 'next/image'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SectionTitle } from './section-title'

const photos = [
  { src: '/images/sacrarya-live.png', alt: 'Sacrarya em apresentação ao vivo, sob luzes e fumaça', caption: 'Ao vivo · Limeira' },
  { src: '/images/sacrarya-band.png', alt: 'Integrantes da banda tocando no palco', caption: 'No palco · 2025' },
  { src: '/images/sacrarya-band.png', alt: 'Detalhe de guitarrista durante uma apresentação', caption: 'Entre riffs · Ao vivo' },
  { src: '/images/sacrarya-live.png', alt: 'Luzes vermelhas e plateia em um show de metal', caption: 'A energia · Ao vivo' },
]

export function GallerySection() {
  const [activePhoto, setActivePhoto] = useState<number | null>(null)

  useEffect(() => {
    if (activePhoto === null) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActivePhoto(null)
      if (event.key === 'ArrowRight') setActivePhoto((current) => current === null ? null : (current + 1) % photos.length)
      if (event.key === 'ArrowLeft') setActivePhoto((current) => current === null ? null : (current - 1 + photos.length) % photos.length)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [activePhoto])

  const movePhoto = (step: number) => setActivePhoto((current) => current === null ? null : (current + step + photos.length) % photos.length)

  return (
    <section className="gallery-section" id="galeria" aria-labelledby="gallery-title">
      <div className="page-container gallery-heading">
        <SectionTitle eyebrow="Fragmentos de palco" title="Galeria" id="gallery-title" description="Registros de shows, bastidores e muito mais." />
        <p className="demo-note">Imagens ilustrativas</p>
      </div>
      <div className="page-container gallery-grid">
        {photos.map((photo, index) => (
          <button className={`gallery-tile gallery-tile-${index + 1}`} type="button" key={`${photo.caption}-${index}`} onClick={() => setActivePhoto(index)} aria-label={`Ampliar imagem: ${photo.caption}`}>
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 50vw, 25vw" style={{ objectPosition: index === 2 ? '30% center' : 'center' }} />
            <span className="gallery-caption">{photo.caption}</span>
          </button>
        ))}
      </div>
      {activePhoto !== null && (
        <div className="lightbox" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActivePhoto(null) }}>
          <div className="lightbox-panel" role="dialog" aria-modal="true" aria-label="Galeria de fotos">
            <button className="lightbox-close" type="button" onClick={() => setActivePhoto(null)} aria-label="Fechar galeria"><X /></button>
            <button className="lightbox-arrow lightbox-prev" type="button" onClick={() => movePhoto(-1)} aria-label="Foto anterior"><ArrowLeft /></button>
            <Image src={photos[activePhoto].src} alt={photos[activePhoto].alt} width={1600} height={1000} className="lightbox-image" />
            <button className="lightbox-arrow lightbox-next" type="button" onClick={() => movePhoto(1)} aria-label="Próxima foto"><ArrowRight /></button>
            <p className="lightbox-caption">{photos[activePhoto].caption} <span>{String(activePhoto + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</span></p>
          </div>
        </div>
      )}
    </section>
  )
}
