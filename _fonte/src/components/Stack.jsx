import { useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/motion.js'
import { CAMADAS, EXTRAS } from '../data.js'

export default function Stack() {
  const raiz = useRef(null)
  const [ativa, setAtiva] = useState(0)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Vista explodida: as placas começam encostadas e se afastam conforme a seção entra.
      mm.add('(min-width: 900px)', () => {
        gsap.fromTo(
          '.iso-cena',
          { '--vao': '6px' },
          {
            '--vao': '58px',
            ease: 'none',
            scrollTrigger: { trigger: '.stack-corpo', start: 'top 85%', end: 'top 15%', scrub: 0.6 },
          },
        )
      })

      // A camada que está no meio da tela acende no diagrama.
      gsap.utils.toArray('.camada').forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 60%',
          end: 'bottom 60%',
          onToggle: (s) => s.isActive && setAtiva(i),
        })
      })
    },
    { scope: raiz },
  )

  return (
    <section className="secao stack" id="stack" aria-labelledby="t-stack" ref={raiz}>
      <div className="largura">
        <header className="secao-cabeca">
          <h2 id="t-stack">Da tela ao banco, e o que vem depois</h2>
          <p>Sigo um problema por todas as camadas, sem passar o bastão.</p>
        </header>

        <div className="stack-corpo">
          <div className="iso" aria-hidden="true">
            <div className="iso-cena">
              {CAMADAS.map((c, i) => (
                <div
                  key={c.id}
                  className={`placa c-${c.id}${ativa === i ? ' acesa' : ''}`}
                  style={{ '--i': CAMADAS.length - 1 - i }}
                >
                  <span>{c.nome}</span>
                </div>
              ))}
            </div>
          </div>

          <ol className="camadas">
            {CAMADAS.map((c, i) => (
              <li key={c.id} className={`camada c-${c.id}${ativa === i ? ' acesa' : ''}`}>
                <h3>{c.nome}</h3>
                <p>{c.texto}</p>
                <p className="camada-techs">{c.techs}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="stack-extras">{EXTRAS}</p>
      </div>
    </section>
  )
}
