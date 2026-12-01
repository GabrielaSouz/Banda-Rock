import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { GallerySection } from '@/components/gallery-section'
import { HeroSection } from '@/components/hero-section'
import { MusicSection } from '@/components/music-section'
import { NewsSection } from '@/components/news-section'
import { ShowsSection } from '@/components/shows-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { ScrollReveal } from '@/components/scroll-reveal'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ScrollReveal><ShowsSection /></ScrollReveal>
        <ScrollReveal><MusicSection /></ScrollReveal>
        <ScrollReveal><AboutSection /></ScrollReveal>
        <ScrollReveal><GallerySection /></ScrollReveal>
        <ScrollReveal><NewsSection /></ScrollReveal>
        <ScrollReveal><ContactSection /></ScrollReveal>
      </main>
      <SiteFooter />
    </>
  )
}
