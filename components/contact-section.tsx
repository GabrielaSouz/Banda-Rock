'use client'

import { ArrowRight, Camera, Mail, MapPin, Music2, Video } from 'lucide-react'
import { FormEvent, useState } from 'react'
import { SectionTitle } from './section-title'

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="contact-section section-texture" id="contato" aria-labelledby="contact-title">
      <div className="page-container contact-layout">
        <div className="contact-intro">
          <SectionTitle eyebrow="Booking & contato" title="Vamos fazer barulho?" id="contact-title" />
          <p>Convide o Sacrarya para o seu evento ou fale com a gente.</p>
          <span className="demo-note">Informações demonstrativas</span>
        </div>
        <div className="contact-details">
          <a href="mailto:contato@sacrarya.com.br"><Mail /><span>contato@sacrarya.com.br<small>E-mail demonstrativo</small></span></a>
          <p><MapPin /><span>Limeira, SP<small>Brasil</small></span></p>
          <div className="contact-socials" aria-label="Redes sociais">
            <a href="https://open.spotify.com/search/Sacrarya" target="_blank" rel="noreferrer" aria-label="Spotify"><Music2 /></a>
            <a href="https://www.youtube.com/results?search_query=Sacrarya" target="_blank" rel="noreferrer" aria-label="YouTube"><Video /></a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Camera /></a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Seu nome<input name="name" autoComplete="name" placeholder="Como podemos te chamar?" required /></label>
            <label>Seu e-mail<input name="email" type="email" autoComplete="email" placeholder="voce@email.com" required /></label>
          </div>
          <label>Assunto<input name="subject" placeholder="Booking, parceria, imprensa..." required /></label>
          <label>Mensagem<textarea name="message" rows={3} placeholder="Conta um pouco pra gente" required /></label>
          <div className="form-submit-row">
            <button className="button button-outline" type="submit">Enviar mensagem <ArrowRight size={15} /></button>
            {submitted && <p className="form-feedback" role="status">Demonstração enviada. Nenhum dado foi transmitido.</p>}
          </div>
          <p className="form-disclaimer">Formulário demonstrativo — não envia informações.</p>
        </form>
      </div>
    </section>
  )
}
