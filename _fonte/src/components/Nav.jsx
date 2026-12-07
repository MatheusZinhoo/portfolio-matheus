import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, irPara } from '../lib/motion.js'
import { CURRICULO } from '../data.js'

const LINKS = [
  ['#stack', 'Stack'],
  ['#projetos', 'Projetos'],
  ['#trajetoria', 'Trajetória'],
  ['#contato', 'Contato'],
]

export default function Nav() {
  const raiz = useRef(null)

  // Linha fina no rodapé da barra: quanto da página já foi lida.
  // A barra ganha fundo de vidro depois que a página começa a rolar.
  useGSAP(
    () => {
      ScrollTrigger.create({
        start: 24,
        end: 'max',
        onToggle: (s) => raiz.current.classList.toggle('rolou', s.isActive),
      })
      gsap.fromTo(
        '.nav-progresso',
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } },
      )
    },
    { scope: raiz },
  )

  return (
    <header className="nav" ref={raiz}>
      <a className="nav-marca" href="#topo" onClick={irPara}>
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8" fill="#0D0F14" stroke="rgba(255,255,255,.16)" />
          <path d="M7.5 23V9.5l4.5 8 4.5-8V23" fill="none" stroke="#EDEEF2" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M20 12h5M20 16.5h3.5M20 21h5" stroke="url(#g)" strokeWidth="2.2" strokeLinecap="round" />
          <defs>
            <linearGradient id="g" x1="20" x2="25" y1="12" y2="21" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7C85FF" />
              <stop offset="1" stopColor="#4DD6F0" />
            </linearGradient>
          </defs>
        </svg>
        Matheus Cardozo
      </a>
      <nav aria-label="Seções">
        <ul>
          {LINKS.map(([href, nome]) => (
            <li key={href}>
              <a href={href} onClick={irPara}>
                {nome}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="nav-cv" href={CURRICULO} download>
        Currículo
      </a>
      <span className="nav-progresso" aria-hidden="true" />
    </header>
  )
}
