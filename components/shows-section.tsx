import { ArrowRight, Ticket } from 'lucide-react'
import { SectionTitle } from './section-title'

const shows = [
  { day: '13', month: 'DEZ', city: 'Limeira, SP', venue: 'Espaço Cultural Riverside', time: '20h' },
  { day: '24', month: 'JAN', city: 'São Paulo, SP', venue: 'Fabrique Club', time: '21h' },
  { day: '07', month: 'FEV', city: 'Campinas, SP', venue: 'House of Rock', time: '20h30' },
]

export function ShowsSection() {
  return (
    <section className="shows-section section-texture" id="agenda" aria-labelledby="shows-title">
      <div className="page-container shows-layout">
        <div className="shows-intro">
          <SectionTitle eyebrow="Na estrada" title="Próximos shows" id="shows-title" />
          <p>Venha sentir a energia do Sacrarya ao vivo.</p>
          <span className="demo-note">Agenda ilustrativa · datas e locais demonstrativos</span>
          <a className="text-link" href="#contato">Ver toda a agenda <ArrowRight size={16} /></a>
        </div>
        <div className="show-list">
          {shows.map((show) => (
            <article className="show-card" key={`${show.day}-${show.month}`}>
              <div className="show-date"><strong>{show.day}</strong><span>{show.month}</span></div>
              <div className="show-details"><h3>{show.city}</h3><p>{show.venue}</p><span className="show-time">Portas às {show.time}</span></div>
              <a className="show-ticket" href="#contato" aria-label={`Consultar ingressos para ${show.city}`}><Ticket size={15} /> Ingressos <ArrowRight size={14} /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
