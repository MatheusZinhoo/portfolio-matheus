import { useRef } from 'react'
import { gsap, SplitText, useGSAP, irPara, MOVIMENTO } from '../lib/motion.js'
import { CURRICULO, GITHUB, LINKEDIN, WHATSAPP } from '../data.js'
import Particulas from './Particulas.jsx'
import Trace from './Trace.jsx'

export default function Hero() {
  const raiz = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOVIMENTO, ({ conditions: { cheio } }) => {
        // Entrada: letras do nome saem do desfoque, uma a uma; o resto aparece logo depois.
        // No modo calmo é a mesma sequência, só sem deslocamento.
        const split = SplitText.create('.hero h1', { type: 'words,chars', charsClass: 'letra' })
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.from('.hero-selo', { opacity: 0, y: cheio ? 10 : 0, duration: 0.6 }, 0.1)
          .from(
            split.chars,
            { opacity: 0, filter: 'blur(14px)', yPercent: cheio ? 30 : 0, duration: 1.1, stagger: 0.035, ease: 'expo.out' },
            0.2,
          )
          .from('.hero-lead, .hero-acoes, .hero-links', { opacity: 0, y: cheio ? 16 : 0, duration: 0.8, stagger: 0.08 }, 0.7)
          .from('.particulas', { opacity: 0, duration: 2.2, ease: 'power2.inOut' }, 0)
          .from('.hero-produto', { opacity: 0, y: cheio ? 60 : 0, duration: 1.2, ease: 'expo.out' }, 0.9)

        if (!cheio) return

        // O "print do produto" começa inclinado e fica reto conforme a rolagem.
        gsap.fromTo(
          '.hero-inclina',
          { rotateX: 24, scale: 0.92 },
          {
            rotateX: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.hero-produto', start: 'top bottom', end: 'top 25%', scrub: 0.5 },
          },
        )
        // As partículas afundam e somem quando o topo sai da tela.
        gsap.to('.particulas', {
          opacity: 0.15,
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        })
      })
    },
    { scope: raiz },
  )

  return (
    <section className="hero" id="topo" aria-label="Apresentação" ref={raiz}>
      <Particulas />
      <div className="hero-brilho" aria-hidden="true" />

      <div className="largura hero-texto">
        <p className="hero-selo">
          <i aria-hidden="true" />
          Aberto a novas oportunidades
        </p>
        <h1>Matheus Cardozo</h1>
        <p className="hero-lead">
          Desenvolvedor full stack. React, APIs REST, InterSystems IRIS e Python, com duas plataformas SaaS em
          produção.
        </p>
        <div className="hero-acoes">
          <a className="botao primario" href="#projetos" onClick={irPara} data-ima>
            Ver projetos
          </a>
          <a className="botao vidro" href={CURRICULO} download data-ima>
            Baixar currículo
          </a>
        </div>
        <p className="hero-links">
          <a href={GITHUB} target="_blank" rel="noopener">
            GitHub
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener">
            WhatsApp
          </a>
        </p>
      </div>

      <div className="largura hero-produto">
        <div className="hero-inclina">
          <Trace atrasoInicial={0.4} />
        </div>
        <p className="trace-nota">Nomes e tempos simplificados. Passe o mouse nas linhas.</p>
      </div>
    </section>
  )
}
