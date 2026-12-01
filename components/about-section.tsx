import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { SectionTitle } from './section-title'

const members = [
  { role: 'Voz', name: 'Vinicius', photo: '/images/voz.jpg' },
  { role: 'Guitarra', name: 'Roberto', photo: '/images/guitarra.jpg' },
  { role: 'Baixo', name: 'Jonathan', photo: '/images/baixo.jpg' },
  { role: 'Bateria', name: 'Henrique', photo: '/images/bateria.jpg' },
]

export function AboutSection() {
  return (
    <section className="about-section section-texture" id="banda" aria-labelledby="about-title">
      <div className="page-container about-layout">
        <div className="about-copy">
          <SectionTitle eyebrow="Quem somos" title="A banda" id="about-title" />
          <p>Sacrarya é uma banda de modern metal de Limeira, São Paulo. Um projeto que transforma peso e intensidade em música, conectando diferentes influências em um som próprio.</p>
          <p>Quatro músicos, uma inquietação em comum e a vontade de seguir criando, explorando e se conectando através da música.</p>
          <a className="text-link" href="#contato">Conheça mais sobre nós <ArrowRight size={16} /></a>
        </div>
        <div className="member-grid" aria-label="Integrantes e instrumentos">
          {members.map((member, index) => (
            <article className="member-card" key={member.role}>
              <div className="member-photo">
                <Image src={member.photo} alt={`Fotografia de ${member.name} - ${member.role}`} fill sizes="(max-width: 700px) 50vw, 20vw" />
                <span className="member-index">0{index + 1}</span>
              </div>
              <div className="member-caption"><span>{member.role}</span><strong>{member.name}</strong></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
