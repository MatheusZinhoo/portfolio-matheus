import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/motion.js'
import { CENARIOS, NOME_CAMADA } from '../data.js'

const DURACAO = 2.4 // segundos que o "playhead" leva para cruzar o trace inteiro
const PAUSA_ENTRE = 4.5 // segundos parado no fim antes de trocar sozinho de cenário

const MAX_LINHAS = Math.max(...CENARIOS.map((x) => x.spans.length)) // altura fixa: o painel não pula ao trocar

const pct = (v, total) => `${(v / total) * 100}%`

function formata(v, c) {
  if (c.emSegundos) return `${(v / 1000).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s`
  if (c.total < 20) return `${v.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} ms`
  return `${Math.round(v)} ms`
}

function marcas(c) {
  const passo = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000].find((p) => c.total / p <= 5) ?? 1000
  const lista = []
  for (let t = 0; t <= c.total + 1e-9; t += passo) lista.push(t)
  return lista
}

function rotuloMarca(t, c, ultima) {
  if (c.emSegundos) return t === 0 ? '0' : `${t / 1000} s`
  return ultima ? `${t} ms` : String(t)
}

export default function Trace({ atrasoInicial = 0 }) {
  const raiz = useRef(null)
  const [ativo, setAtivo] = useState(0)
  const [rodada, setRodada] = useState(0)
  const [foco, setFoco] = useState(null)
  const automatico = useRef(true)
  const primeira = useRef(true)
  const visivel = useRef(false)
  const parado = useRef(false) // ponteiro sobre o painel: não troca de cenário
  const timer = useRef(null)
  const tl = useRef(null)

  const c = CENARIOS[ativo]

  const agendaProximo = useCallback(() => {
    clearTimeout(timer.current)
    if (!automatico.current) return
    timer.current = setTimeout(function tenta() {
      if (!automatico.current) return
      if (parado.current || !visivel.current) {
        timer.current = setTimeout(tenta, 1200)
        return
      }
      setFoco(null)
      setAtivo((a) => (a + 1) % CENARIOS.length)
    }, PAUSA_ENTRE * 1000)
  }, [])

  // A animação de cada cenário: o playhead cruza, as barras crescem quando ele passa
  // e o tempo decorrido sobe junto. No fim aparecem a cota total e o status.
  useGSAP(
    () => {
      const el = raiz.current
      const barras = el.querySelectorAll('.span-barra')
      const linhas = el.querySelectorAll('.span')
      const tempo = el.querySelector('.trace-tempo')
      el.classList.remove('terminou')

      // começa pausado até o painel aparecer na tela; "o" é o respiro antes do playhead andar
      const o = primeira.current ? atrasoInicial : 0.2
      const t = gsap.timeline({
        paused: !visivel.current,
        onComplete: () => {
          el.classList.add('terminou')
          agendaProximo()
        },
      })
      primeira.current = false

      gsap.set(barras, { scaleX: 0 })
      gsap.set(linhas, { opacity: 0.28 })
      t.fromTo('.trace-cabeca', { left: '0%', opacity: 1 }, { left: '100%', duration: DURACAO, ease: 'none' }, o)
      t.to('.trace-cabeca', { opacity: 0, duration: 0.3 }, o + DURACAO)
      const decorrido = { v: 0 }
      t.to(
        decorrido,
        { v: c.total, duration: DURACAO, ease: 'none', onUpdate: () => (tempo.textContent = formata(decorrido.v, c)) },
        o,
      )
      c.spans.forEach((s, i) => {
        const inicio = o + (s.ini / c.total) * DURACAO
        const dur = Math.max((s.dur / c.total) * DURACAO, 0.06)
        t.to(linhas[i], { opacity: 1, duration: 0.18 }, inicio)
        t.to(barras[i], { scaleX: 1, duration: dur, ease: 'none' }, inicio)
      })
      t.fromTo('.trace-cota', { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: 'power3.out' }, o + DURACAO)
      t.fromTo(
        '.trace-status, .trace-cota-rotulo',
        { opacity: 0, y: 4 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' },
        o + DURACAO + 0.15,
      )
      tl.current = t
    },
    { scope: raiz, dependencies: [ativo, rodada], revertOnUpdate: true },
  )

  // Pausa tudo quando o painel sai da tela e retoma quando volta.
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        visivel.current = e.isIntersecting
        if (!tl.current) return
        if (e.isIntersecting) tl.current.resume()
        else tl.current.pause()
      },
      { threshold: 0.2 },
    )
    io.observe(raiz.current)
    return () => {
      io.disconnect()
      clearTimeout(timer.current)
    }
  }, [])

  // Outros pontos da página podem pedir um cenário (ex.: "ver o fluxo no trace").
  useEffect(() => {
    const ouvir = (e) => {
      const i = CENARIOS.findIndex((x) => x.id === e.detail)
      if (i < 0) return
      automatico.current = false
      clearTimeout(timer.current)
      setFoco(null)
      setAtivo(i)
      setRodada((r) => r + 1)
    }
    window.addEventListener('trace:cenario', ouvir)
    return () => window.removeEventListener('trace:cenario', ouvir)
  }, [])

  const escolhe = (i) => {
    automatico.current = false
    clearTimeout(timer.current)
    setFoco(null)
    if (i === ativo) setRodada((r) => r + 1)
    else setAtivo(i)
  }

  const teclasAbas = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const n = (ativo + (e.key === 'ArrowRight' ? 1 : -1) + CENARIOS.length) % CENARIOS.length
    escolhe(n)
    raiz.current.querySelectorAll('[role="tab"]')[n]?.focus()
  }

  const span = foco != null ? c.spans[foco] : null
  const lista = marcas(c)

  return (
    <figure
      ref={raiz}
      className="trace cartao"
      onPointerEnter={() => (parado.current = true)}
      onPointerLeave={() => (parado.current = false)}
    >
      <figcaption className="trace-titulo">
        <span>Três fluxos do meu trabalho, rastreados do início ao fim</span>
        <button type="button" className="trace-repetir" onClick={() => escolhe(ativo)}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2.5v3h-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Rodar de novo
        </button>
      </figcaption>

      <div className="trace-abas" role="tablist" aria-label="Fluxos" onKeyDown={teclasAbas}>
        {CENARIOS.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`aba-${x.id}`}
            aria-selected={i === ativo}
            aria-controls="trace-painel"
            tabIndex={i === ativo ? 0 : -1}
            onClick={() => escolhe(i)}
          >
            {x.aba}
          </button>
        ))}
      </div>

      <div className="trace-painel" id="trace-painel" role="tabpanel" aria-labelledby={`aba-${c.id}`}>
        <div className="trace-req">
          <span className="req-metodo">{c.metodo}</span>
          <code className="req-alvo">{c.alvo}</code>
          <span className="trace-status">
            <i aria-hidden="true" />
            {c.status}
          </span>
          <span className="trace-tempo" aria-hidden="true">
            {formata(0, c)}
          </span>
        </div>

        <div className="trace-corpo">
          <div className="trace-regua" aria-hidden="true">
            <span className="regua-vazio" />
            <span className="regua-trilho">
              {lista.map((t, i) => (
                <span key={t} className="marca" style={{ left: pct(t, c.total) }}>
                  {rotuloMarca(t, c, i === lista.length - 1)}
                </span>
              ))}
            </span>
          </div>

          <div className="trace-cota-linha" aria-hidden="true">
            <span className="regua-vazio" />
            <span className="regua-trilho">
              <span className="trace-cota" />
              <b className="trace-cota-rotulo">{formata(c.total, c)}</b>
            </span>
          </div>

          <ul className="trace-linhas" style={{ '--linhas': MAX_LINHAS }}>
            {c.spans.map((s, i) => (
              <li
                key={`${c.id}-${i}`}
                className={`span c-${s.camada}${s.nivel ? ' filho' : ''}${foco === i ? ' em-foco' : ''}`}
                style={{ '--nivel': s.nivel }}
                tabIndex={0}
                aria-label={`${s.nome}, ${s.faz}. ${NOME_CAMADA[s.camada]}, de ${formata(s.ini, c)} a ${formata(s.ini + s.dur, c)}. ${s.detalhe}`}
                onPointerEnter={() => setFoco(i)}
                onPointerLeave={() => setFoco(null)}
                onFocus={() => setFoco(i)}
                onBlur={() => setFoco(null)}
              >
                <span className="span-rotulo">
                  <code>{s.nome}</code>
                  <span className="span-faz">{s.faz}</span>
                </span>
                <span className="span-trilho">
                  <span className="span-barra" style={{ left: pct(s.ini, c.total), width: pct(s.dur, c.total) }} />
                </span>
              </li>
            ))}
          </ul>

          <div className="trace-grade" aria-hidden="true">
            {lista.map((t) => (
              <span key={t} style={{ left: pct(t, c.total) }} />
            ))}
            <span className="trace-cabeca" />
          </div>
        </div>

        <div className="trace-detalhe">
          {span ? (
            <p>
              <span className={`chip c-${span.camada}`}>{NOME_CAMADA[span.camada]}</span>
              <span>
                <code>{span.nome}</code>, de {formata(span.ini, c)} a {formata(span.ini + span.dur, c)}. {span.detalhe}
              </span>
            </p>
          ) : (
            <p>
              <span>
                {c.legenda}
                {c.link && (
                  <>
                    {' '}
                    <a href={c.link} target="_blank" rel="noopener">
                      Abrir o site da pizzaria
                    </a>
                  </>
                )}
              </span>
            </p>
          )}
        </div>
      </div>
    </figure>
  )
}
