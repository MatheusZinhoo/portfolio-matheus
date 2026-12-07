import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/motion.js'
import { FORMACAO, TRAJETORIA } from '../data.js'

export default function Trajetoria() {
  const raiz = useRef(null)

  // A linha do tempo se desenha com a rolagem; cada marco acende quando a linha chega nele.
  useGSAP(
    () => {
      gsap.fromTo(
        '.tempo-linha',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.tempo', start: 'top 65%', end: 'bottom 65%', scrub: 0.4 },
        },
      )
      gsap.utils.toArray('.marco').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 65%',
          onEnter: () => el.classList.add('aceso'),
          onLeaveBack: () => el.classList.remove('aceso'),
        })
      })
    },
    { scope: raiz },
  )

  return (
    <section className="secao trajetoria" id="trajetoria" aria-labelledby="t-trajetoria" ref={raiz}>
      <div className="largura">
        <header className="secao-cabeca">
          <h2 id="t-trajetoria">Trajetória</h2>
        </header>

        <div className="tempo">
          <span className="tempo-trilho" aria-hidden="true">
            <span className="tempo-linha" />
          </span>
          <ol className="tempo-lista">
          {TRAJETORIA.map((t) => (
            <li className="marco" key={t.empresa}>
              <p className="marco-quando">{t.quando}</p>
              <div className="marco-corpo">
                <h3>
                  {t.cargo}
                  <span className="marco-empresa">{t.empresa}</span>
                </h3>
                <ul>
                  {t.itens.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
          </ol>
        </div>
        <p className="formacao">
          <strong>Formação.</strong> {FORMACAO}
        </p>
      </div>
    </section>
  )
}
