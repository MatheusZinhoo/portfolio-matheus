import { useEffect, useRef, useState } from 'react'
import { CURRICULO, EMAIL, GITHUB, LINKEDIN, REPO, TELEFONE, WHATSAPP } from '../data.js'

const ANO = new Date().getFullYear()
const SIMBOLOS = 'abcdefghijklmnopqrstuvwxyz0123456789@._'

// Embaralha o texto e vai revelando da esquerda para a direita.
function useEmbaralha(texto) {
  const [mostra, setMostra] = useState(texto)
  const quadro = useRef(0)
  const roda = () => {
    cancelAnimationFrame(quadro.current)
    const inicio = performance.now()
    const passo = (agora) => {
      const revelados = Math.floor((agora - inicio) / 22)
      const saida = [...texto]
        .map((ch, i) => (i < revelados || ch === '@' || ch === '.' ? ch : SIMBOLOS[(Math.random() * SIMBOLOS.length) | 0]))
        .join('')
      setMostra(saida)
      if (revelados < texto.length) quadro.current = requestAnimationFrame(passo)
    }
    quadro.current = requestAnimationFrame(passo)
  }
  useEffect(() => () => cancelAnimationFrame(quadro.current), [])
  return [mostra, roda]
}

export default function Contato() {
  const [texto, embaralha] = useEmbaralha(EMAIL)
  const [copiado, setCopiado] = useState(false)
  const espera = useRef(0)

  useEffect(() => () => clearTimeout(espera.current), [])

  const copia = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopiado(true)
      clearTimeout(espera.current)
      espera.current = setTimeout(() => setCopiado(false), 2200)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <footer className="contato" id="contato" aria-labelledby="t-contato">
      <div className="largura">
        <h2 id="t-contato">Procurando alguém para o time?</h2>
        <p className="contato-texto">
          Vagas remotas ou presenciais em Jaraguá do Sul e região.
        </p>

        <div className="contato-email">
          <a href={`mailto:${EMAIL}`} onPointerEnter={embaralha} onFocus={embaralha} aria-label={`Enviar e-mail para ${EMAIL}`}>
            <span aria-hidden="true">{texto}</span>
          </a>
          <button type="button" className={`botao vidro${copiado ? ' feito' : ''}`} onClick={copia} data-ima>
            <span aria-live="polite">{copiado ? 'E-mail copiado' : 'Copiar e-mail'}</span>
          </button>
        </div>

        <ul className="contato-links">
          <li>
            <a href={WHATSAPP} target="_blank" rel="noopener">
              WhatsApp {TELEFONE}
            </a>
          </li>
          <li>
            <a href={LINKEDIN} target="_blank" rel="noopener">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={GITHUB} target="_blank" rel="noopener">
              GitHub
            </a>
          </li>
          <li>
            <a href={CURRICULO} download>
              Currículo em PDF
            </a>
          </li>
        </ul>

        <div className="rodape">
          <p>© {ANO} Matheus Cardozo e Silva. Jaraguá do Sul, SC.</p>
          <p>
            Feito com React, GSAP e WebGL.{' '}
            <a href={REPO} target="_blank" rel="noopener">
              Ver o código
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
