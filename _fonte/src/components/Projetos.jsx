import { useRef } from 'react'
import { gsap, useGSAP, rolarAte } from '../lib/motion.js'
import { CODIGO_HORAS, NOME_CAMADA, OUTROS } from '../data.js'
import Demos from './Demos.jsx'

const PALAVRAS = new Set(['def', 'for', 'in', 'return', 'None', 'import', 'from', 'as', 'if', 'else', 'not', 'and', 'or'])
const TOKEN = /(#.*$)|("(?:[^"\\]|\\.)*")|([A-Za-z_]\w*)(?=\()|([A-Za-z_]\w*)|(\d+)|(\s+|.)/g

// Realce de sintaxe mínimo para o trecho em Python: comentário, string, função, palavra-chave.
function realca(linha) {
  const partes = []
  for (const m of linha.matchAll(TOKEN)) {
    const [txt, com, str, fn, id, num] = m
    let cls = ''
    if (com) cls = 'tk-com'
    else if (str) cls = 'tk-str'
    else if (fn) cls = PALAVRAS.has(fn) ? 'tk-kw' : 'tk-fn'
    else if (id) cls = PALAVRAS.has(id) ? 'tk-kw' : ''
    else if (num) cls = 'tk-num'
    partes.push(cls ? (
      <span key={m.index} className={cls}>
        {txt}
      </span>
    ) : (
      txt
    ))
  }
  return partes
}

function verFluxo() {
  window.dispatchEvent(new CustomEvent('trace:cenario', { detail: 'horas' }))
  rolarAte('#topo')
}

export default function Projetos() {
  const raiz = useRef(null)

  useGSAP(
    () => {
      // O código "entra" linha a linha quando o painel aparece (sem deslocamento: vale no modo calmo também).
      gsap.from('.codigo-linha', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.045,
        scrollTrigger: { trigger: '.codigo', start: 'top 75%', once: true },
      })
    },
    { scope: raiz },
  )

  const linhas = CODIGO_HORAS.split('\n')

  return (
    <section id="projetos" aria-labelledby="t-projetos" ref={raiz}>
      <div className="secao case">
        <div className="largura">
          <header className="secao-cabeca">
            <h2 id="t-projetos">Projetos</h2>
          </header>

          <article className="case-grade" aria-labelledby="t-horas">
            <div className="case-texto">
              <h3 id="t-horas">Apontamento automático de horas</h3>
              <p>A equipe lançava as mesmas horas no Clockify e no Jira, e alguém conferia à mão quem tinha esquecido.</p>
              <p>Agora um script em Python faz os lançamentos todo dia e avisa por e-mail quem não apontou.</p>
              <p className="case-stack">Python, pandas, APIs do Jira e do Clockify</p>
              <button type="button" className="link-botao" onClick={verFluxo}>
                Ver esse fluxo no trace do topo
              </button>
            </div>

            <figure className="codigo cartao">
              <figcaption>
                <code>sync_horas.py</code>
                <span>trecho simplificado</span>
              </figcaption>
              <pre>
                <code>
                  {linhas.map((l, i) => (
                    <span className="codigo-linha" key={i}>
                      <span className="codigo-num" aria-hidden="true">
                        {i + 1}
                      </span>
                      {realca(l)}
                      {'\n'}
                    </span>
                  ))}
                </code>
              </pre>
            </figure>
          </article>
        </div>
      </div>

      <Demos />

      <div className="secao outros">
        <div className="largura">
          <h3 className="outros-titulo">Projetos de estudo</h3>
          <ul className="outros-lista">
            {OUTROS.map((p) => (
              <li key={p.nome} className="outro cartao">
                <h4>{p.nome}</h4>
                <p>{p.texto}</p>
                <p className="outro-stack">{p.stack}</p>
                <p className="outro-camadas">
                  {p.camadas.map((c) => (
                    <span key={c} className={`chip c-${c}`}>
                      {NOME_CAMADA[c]}
                    </span>
                  ))}
                </p>
                <a href={p.link} target="_blank" rel="noopener">
                  Ver o código no GitHub
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
