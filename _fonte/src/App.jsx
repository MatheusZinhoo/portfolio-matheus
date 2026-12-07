import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, SplitText, menosMovimento, registraLenis } from './lib/motion.js'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Stack from './components/Stack.jsx'
import Projetos from './components/Projetos.jsx'
import Trajetoria from './components/Trajetoria.jsx'
import Contato from './components/Contato.jsx'

export default function App() {
  // Rolagem suave (Lenis) sincronizada com o ScrollTrigger. Desligada para quem pede menos movimento.
  useEffect(() => {
    if (menosMovimento()) return
    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 })
    registraLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const tique = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tique)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tique)
      registraLenis(null)
      lenis.destroy()
    }
  }, [])

  // Borda luminosa dos cartões: guarda a posição do ponteiro relativa ao cartão sob ele.
  useEffect(() => {
    const move = (e) => {
      const el = e.target.closest?.('.cartao')
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  // Botões "magnéticos": puxam de leve na direção do ponteiro e voltam com mola ao sair.
  useEffect(() => {
    if (menosMovimento() || !window.matchMedia('(pointer: fine)').matches) return
    const limpa = [...document.querySelectorAll('[data-ima]')].map((el) => {
      const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' })
      const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' })
      const move = (e) => {
        const r = el.getBoundingClientRect()
        x((e.clientX - (r.left + r.width / 2)) * 0.28)
        y((e.clientY - (r.top + r.height / 2)) * 0.38)
      }
      const sai = () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)', overwrite: true })
      }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', sai)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', sai)
      }
    })
    return () => limpa.forEach((f) => f())
  }, [])

  // Recalcula as posições quando as fontes terminam de carregar (mudam a altura do texto)
  // e liga a revelação dos títulos: as palavras saem do desfoque quando o título entra na tela.
  useEffect(() => {
    let splits = []
    let gatilhos = []
    let ativo = true
    document.fonts?.ready.then(() => {
      if (!ativo) return
      const calmo = menosMovimento()
      document.querySelectorAll('.secao-cabeca h2, .demos-cabeca h3, .contato h2, .case-texto h3').forEach((t) => {
        const s = SplitText.create(t, { type: 'words', wordsClass: 'palavra' })
        splits.push(s)
        const tw = gsap.from(s.words, {
          opacity: 0,
          filter: 'blur(10px)',
          y: calmo ? 0 : 14,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.06,
          scrollTrigger: { trigger: t, start: 'top 85%', once: true },
        })
        gatilhos.push(tw)
      })
      ScrollTrigger.refresh()
    })
    return () => {
      ativo = false
      gatilhos.forEach((tw) => {
        tw.scrollTrigger?.kill()
        tw.kill()
      })
      splits.forEach((s) => s.revert())
    }
  }, [])

  return (
    <>
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Nav />
      <main id="conteudo">
        <Hero />
        <Stack />
        <Projetos />
        <Trajetoria />
      </main>
      <Contato />
    </>
  )
}
