import { useRef } from 'react'
import { gsap, useGSAP, rolarPara } from '../lib/motion.js'
import { DEMOS } from '../data.js'

const TOTAL = DEMOS.length
const dois = (n) => String(n).padStart(2, '0')

// Dois jeitos de andar pela galeria, com os mesmos controles (setas, contador e barra):
// - desktop com movimento completo: a seção fica presa e a rolagem vertical anda com a fileira;
// - celular ou movimento reduzido: a fileira rola de lado (dedo, trackpad, arrastar com o mouse).
export default function Demos() {
  const raiz = useRef(null)
  const janela = useRef(null)
  const trilho = useRef(null)
  const contador = useRef(null)
  const barra = useRef(null)
  const antes = useRef(null)
  const depois = useRef(null)
  const presa = useRef(null) // ScrollTrigger da galeria presa, quando ela existe

  // distância de um card para o próximo, contando o espaço entre eles
  const passoLateral = () => {
    const cards = trilho.current.children
    return cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 1
  }

  const mostra = (p, n = Math.min(TOTAL, Math.round(p * (TOTAL - 1)) + 1)) => {
    if (contador.current) contador.current.textContent = dois(n)
    if (barra.current) barra.current.style.transform = `scaleX(${Math.max(0.04, p)})`
    antes.current?.setAttribute('aria-disabled', String(p <= 0.005))
    depois.current?.setAttribute('aria-disabled', String(p >= 0.995))
  }

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        raiz.current.classList.add('presa')
        const distancia = () => Math.max(0, trilho.current.scrollWidth - janela.current.clientWidth)
        const anda = gsap.to(trilho.current, {
          x: () => -distancia(),
          ease: 'none',
          scrollTrigger: {
            trigger: raiz.current,
            start: 'top top',
            end: () => `+=${distancia()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (s) => mostra(s.progress),
          },
        })
        presa.current = anda.scrollTrigger

        // cada site entra girando de leve, como uma página virando para a frente
        gsap.utils.toArray('.demo', raiz.current).forEach((card) => {
          gsap.fromTo(
            card,
            { rotateY: -32, scale: 0.86, opacity: 0.25, transformPerspective: 1100, transformOrigin: '0% 50%' },
            {
              rotateY: 0,
              scale: 1,
              opacity: 1,
              ease: 'none',
              scrollTrigger: { containerAnimation: anda, trigger: card, start: 'left 100%', end: 'left 62%', scrub: true },
            },
          )
        })

        return () => {
          raiz.current?.classList.remove('presa')
          presa.current = null
        }
      })

      mm.add('(max-width: 899px), (prefers-reduced-motion: reduce)', () => {
        const j = janela.current
        const atualiza = () => {
          const max = j.scrollWidth - j.clientWidth
          const p = max > 0 ? j.scrollLeft / max : 0
          mostra(p, p >= 0.995 ? TOTAL : Math.round(j.scrollLeft / passoLateral()) + 1)
        }
        atualiza()
        j.addEventListener('scroll', atualiza, { passive: true })

        // arrastar com o mouse; um arraste não conta como clique no site
        let segurando = false
        let moveu = false
        let x0 = 0
        let s0 = 0
        const desce = (e) => {
          if (e.pointerType !== 'mouse' || e.button !== 0) return
          segurando = true
          moveu = false
          x0 = e.clientX
          s0 = j.scrollLeft
        }
        const move = (e) => {
          if (!segurando) return
          const dx = e.clientX - x0
          if (!moveu && Math.abs(dx) > 5) {
            moveu = true
            j.classList.add('arrastando')
          }
          if (moveu) j.scrollLeft = s0 - dx
        }
        const solta = () => {
          segurando = false
          j.classList.remove('arrastando')
        }
        const clique = (e) => {
          if (!moveu) return
          e.preventDefault()
          e.stopPropagation()
          moveu = false
        }
        j.addEventListener('pointerdown', desce)
        window.addEventListener('pointermove', move)
        window.addEventListener('pointerup', solta)
        j.addEventListener('click', clique, true)

        return () => {
          j.removeEventListener('scroll', atualiza)
          j.removeEventListener('pointerdown', desce)
          window.removeEventListener('pointermove', move)
          window.removeEventListener('pointerup', solta)
          j.removeEventListener('click', clique, true)
        }
      })
    },
    { scope: raiz },
  )

  // modo preso: rola a página até o ponto em que o site de índice i (0 a TOTAL-1) está à frente
  const vaiPara = (i) => {
    const st = presa.current
    const alvo = gsap.utils.clamp(0, TOTAL - 1, i)
    rolarPara(st.start + (alvo / (TOTAL - 1)) * (st.end - st.start))
  }

  const passo = (dir) => {
    const st = presa.current
    if (st) vaiPara(Math.round(st.progress * (TOTAL - 1)) + dir)
    else janela.current.scrollBy({ left: dir * passoLateral(), behavior: 'smooth' })
  }

  // no modo preso, o foco do teclado num site leva a galeria até ele
  const focou = (e) => {
    if (!presa.current) return
    const li = e.target.closest('.demo')
    if (li) vaiPara([...trilho.current.children].indexOf(li))
  }

  return (
    <div className="demos" ref={raiz} aria-labelledby="t-sites" role="region">
      <div className="largura demos-cabeca">
        <div>
          <h3 id="t-sites">Dez sites para pequenos negócios</h3>
          <p>
            Marcas fictícias, recursos de verdade.{' '}
            <span className="so-mouse">Passe o mouse para ver a página inteira.</span>
          </p>
        </div>
        <div className="demos-controles">
          <p className="demos-contador" aria-hidden="true">
            <span ref={contador}>01</span> / {dois(TOTAL)}
          </p>
          <button type="button" className="seta" ref={antes} aria-label="Site anterior" aria-disabled="true" onClick={() => passo(-1)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M12 4.5 6.5 10l5.5 5.5" />
            </svg>
          </button>
          <button type="button" className="seta" ref={depois} aria-label="Próximo site" onClick={() => passo(1)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M8 4.5 13.5 10 8 15.5" />
            </svg>
          </button>
        </div>
      </div>

      <div className="demos-janela" ref={janela}>
        <ul className="demos-trilho" ref={trilho} onFocus={focou}>
          {DEMOS.map((d) => (
            <li key={d.id} className="demo">
              <a className="cartao" href={`./sites/${d.id}/`} target="_blank" rel="noopener" title={d.faz} draggable="false">
                <span className="demo-navegador" aria-hidden="true">
                  <span className="demo-url">sites/{d.id}</span>
                </span>
                <span className="demo-tela">
                  <img src={`./shots/${d.id}.webp`} alt="" loading="lazy" decoding="async" draggable="false" />
                </span>
                <span className="demo-info">
                  <span className="demo-nome">{d.nome}</span>
                  <span className="demo-tipo">{d.tipo}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="largura demos-progresso" aria-hidden="true">
        <span ref={barra} />
      </div>
    </div>
  )
}
