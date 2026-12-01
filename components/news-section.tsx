'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { SectionTitle } from './section-title'
import { useEffect, useState } from 'react'

const stories = [
  { category: 'Lançamento', date: 'NOV 2025', title: 'Um novo capítulo começa', description: 'Navina EP: três faixas, novas camadas e o som da banda em transformação.', image: '/images/navina-cover.png', alt: 'Arte abstrata do EP Navina' },
  { category: 'Ao vivo', date: 'OUT 2025', title: 'Nos encontramos no palco', description: 'A intensidade de tocar junto — registros de uma noite que ficou na memória.', image: '/images/sacrarya-live.png', alt: 'Show de metal com iluminação dramática' },
  { category: 'Bastidores', date: 'SET 2025', title: 'Entre ensaios e ideias', description: 'Um olhar para os momentos e processos que acontecem longe dos refletores.', image: '/images/sacrarya-band.png', alt: 'Banda tocando em um palco escuro' },
  { category: 'Estúdio', date: 'AGO 2025', title: 'Gravando o som', description: 'Processo de captura e produção das novas faixas do álbum.', image: '/images/sacrarya-live.png', alt: 'Banda em estúdio de gravação' },
]

export function NewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % stories.length)
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length)

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const featuredStory = stories[currentIndex]
  const listStories = stories.filter((_, index) => index !== currentIndex).slice(0, 3)

  return (
    <section className="news-section section-texture" id="novidades" aria-labelledby="news-title">
      <div className="page-container">
        <div className="news-heading"><SectionTitle eyebrow="Diário de bordo" title="Novidades" id="news-title" /><span className="demo-note">Conteúdo demonstrativo</span></div>
        
        <div className="news-layout">
          {/* Imagem grande destacada */}
          <div className="news-featured">
            <article className="news-card-large">
              <a className="news-image-large" href="#contato" aria-label={`Saiba mais: ${featuredStory.title}`}>
                <Image src={featuredStory.image} alt={featuredStory.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
                <span className="news-category">{featuredStory.category}</span>
              </a>
              <div className="news-copy-large">
                <span className="news-date">{featuredStory.date}</span>
                <h3>{featuredStory.title}</h3>
                <p>{featuredStory.description}</p>
                <a className="news-link" href="#contato" aria-label={`Ler mais: ${featuredStory.title}`}><ArrowUpRight size={17} /></a>
              </div>
            </article>
            
            {/* Navegação do carrossel */}
            <div className="carousel-nav">
              <button className="carousel-btn carousel-prev" onClick={prevSlide} aria-label="Anterior">
                <ArrowUpRight size={20} style={{ transform: 'rotate(-90deg)' }} />
              </button>
              <div className="carousel-dots">
                {stories.map((_, index) => (
                  <button
                    key={index}
                    className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Ir para notícia ${index + 1}`}
                  />
                ))}
              </div>
              <button className="carousel-btn carousel-next" onClick={nextSlide} aria-label="Próximo">
                <ArrowUpRight size={20} style={{ transform: 'rotate(90deg)' }} />
              </button>
            </div>
          </div>

          {/* Lista lateral com 3 itens */}
          <div className="news-list">
            {listStories.map((story, index) => (
              <article className="news-card-small" key={story.title}>
                <a className="news-image-small" href="#contato" aria-label={`Saiba mais: ${story.title}`}>
                  <Image src={story.image} alt={story.alt} fill sizes="(max-width: 700px) 100vw, 25vw" />
                  <span className="news-category-small">{story.category}</span>
                </a>
                <div className="news-copy-small">
                  <span className="news-date">{story.date}</span>
                  <h4>{story.title}</h4>
                  <p>{story.description}</p>
                  <a className="news-link-small" href="#contato" aria-label={`Ler mais: ${story.title}`}><ArrowUpRight size={14} /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
