import { useEffect, useRef, useState } from 'react'
import DecryptedText from './components/reactbits/DecryptedText.jsx'
import FaultyTerminal from './components/reactbits/FaultyTerminal.jsx'
import VariableProximity from './components/reactbits/VariableProximity.jsx'
import ScrollReveal from './components/reactbits/ScrollReveal.jsx'
import AnimatedContent from './components/reactbits/AnimatedContent.jsx'
import SpotlightCard from './components/reactbits/SpotlightCard.jsx'
import CountUp from './components/reactbits/CountUp.jsx'
import ClickSpark from './components/reactbits/ClickSpark.jsx'

const EMAIL = 'matheuscardozoesilva@gmail.com'
const WHATSAPP = 'https://wa.me/5547996559713?text=Oi%20Matheus!%20Vi%20seu%20portf%C3%B3lio.'
const LINKEDIN = 'https://www.linkedin.com/in/matheus-cardozo-e-silva-1bb743251/'
const GITHUB = 'https://github.com/MatheusZinhoo'
const CURRICULO = './curriculo-matheus-cardozo.pdf'

const menosMovimento = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// O resumo como um objeto JavaScript, do jeito que aparece no console do Node.
const PERFIL = [
  ['cargo', "'Desenvolvedor Full Stack'"],
  ['cidade', "'Jaraguá do Sul, SC'"],
  ['experiencia', "'2,5 anos'"],
  ['front', "['React', 'JavaScript', 'Tailwind']"],
  ['back', "['APIs REST', 'Node.js', 'Java', 'InterSystems IRIS']"],
  ['automacao', "['Python']"],
  ['emProducao', "'2 plataformas SaaS'"],
  ['disponivel', 'true'],
]

function Terminal() {
  const total = PERFIL.length
  const [linhas, setLinhas] = useState(() => (menosMovimento() ? total : 0))

  useEffect(() => {
    if (linhas >= total) return
    const t = setTimeout(() => setLinhas((n) => n + 1), linhas === 0 ? 900 : 260)
    return () => clearTimeout(t)
  }, [linhas, total])

  return (
    <figure className="terminal" aria-label="Resumo do perfil como um objeto JavaScript no console">
      <pre>
        <code>
          <span className="prompt">&gt;</span> console.log(matheus){'\n'}
          {'{\n'}
          {PERFIL.slice(0, linhas).map(([chave, valor], i) => (
            <span className="linha" key={chave}>
              {'  '}
              <span className="sub">{chave}</span>:{' '}
              <DecryptedText
                text={valor}
                animateOn="view"
                sequential
                speed={22}
                revealDirection="start"
                characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789^$%#"
                className="valor"
                encryptedClassName="valor-cifrado"
              />
              {i < total - 1 ? ',' : ''}
              {'\n'}
            </span>
          ))}
          {linhas >= total ? '}\n' : ''}
          <span className="prompt">&gt;</span> <span className={linhas >= total ? 'cursor' : 'cursor oculto'} aria-hidden="true" />
        </code>
      </pre>
    </figure>
  )
}

const NUMEROS = [
  { valor: 2.5, casas: 1, texto: 'anos desenvolvendo software' },
  { valor: 2, texto: 'plataformas SaaS em produção sob minha responsabilidade' },
  { valor: 10, texto: 'sites de demonstração funcionando' },
]

const TRAJETORIA = [
  {
    quando: 'out/2024 até hoje',
    cargo: 'Desenvolvedor de Software',
    empresa: 'Widelab',
    itens: [
      'Mantenho duas plataformas SaaS em produção, com front-end em React e back-end em InterSystems Caché/IRIS.',
      'Crio APIs REST e funcionalidades de ponta a ponta, do banco de dados à interface.',
      'Atendo os clientes direto: levanto necessidades, investigo e corrijo bugs e conduzo implantações, inclusive presenciais.',
      'Automatizei o apontamento de horas da equipe em Python, integrando as APIs do Jira e do Clockify.',
    ],
  },
  {
    quando: 'mar/2024 a out/2024',
    cargo: 'Estágio em desenvolvimento',
    empresa: 'Systêxtil',
    itens: [
      'Funcionalidades em Java e HTML nos sistemas de gestão para a indústria têxtil.',
      'Modelagem de dados e consultas SQL com Oracle e Oracle APEX.',
    ],
  },
  {
    quando: 'out/2021 a fev/2024',
    cargo: 'Operador de laboratório de ensaios',
    empresa: 'WEG',
    itens: ['Ensaios elétricos em capacitores e apoio ao controle de qualidade. Foi onde aprendi a ter cuidado com cada detalhe.'],
  },
]

const PROJETOS = [
  {
    nome: 'Dez sites de demonstração',
    texto:
      'Sites para pequenos negócios que funcionam de verdade: carrinho de pizzaria que calcula a taxa por bairro, agenda de oficina, painel de gestão para barbearia.',
    stack: 'HTML, CSS, JavaScript',
    links: [
      ['Pizzaria', './sites/forno-lima/'],
      ['Salão', './sites/casa-ipe/'],
      ['Oficina', './sites/vale-auto/'],
      ['Painel da barbearia', './sites/corte-reto/'],
      ['Academia', './sites/forja-academia/'],
    ],
    destaque: true,
  },
  {
    nome: 'MiniBlog',
    texto: 'Blog com cadastro, login e rotas protegidas: só quem está logado cria posts e acessa o painel.',
    stack: 'React, React Router, Firebase',
    links: [['Ver o código', 'https://github.com/MatheusZinhoo/MiniBlog']],
  },
  {
    nome: 'FastLocation',
    texto: 'App de consulta de CEP e endereço com histórico que funciona offline e rota até o endereço encontrado.',
    stack: 'Flutter, Dart, MobX, Hive',
    links: [['Ver o código', 'https://github.com/MatheusZinhoo/LocationFlutter']],
  },
  {
    nome: 'Apontamento automático de horas',
    texto:
      'Script em Python que lê as horas do Clockify, lança como worklog no Jira e manda lembrete por e-mail para quem esqueceu de apontar. Acabou com a conferência manual da equipe.',
    stack: 'Python, pandas, APIs do Jira e do Clockify',
    nota: 'Uso interno, código privado',
    destaque: true,
  },
]

const FERRAMENTAS = [
  ['Front-end', 'React, JavaScript, HTML, CSS, Tailwind CSS'],
  ['Back-end', 'APIs REST, Node.js, Java, InterSystems IRIS (ObjectScript)'],
  ['Dados', 'SQL (Oracle), InterSystems IRIS e Caché, Firebase'],
  ['Automação', 'Python (requests, pandas), integrações com Jira e Clockify'],
  ['Mobile', 'Flutter e Dart (MobX, Hive)'],
  ['Dia a dia', 'Git, GitHub, Jira, Clockify, IA para specs e testes'],
]

export default function App() {
  const nomeRef = useRef(null)
  const parado = menosMovimento()

  return (
    <ClickSpark sparkColor="#F0B23A" sparkSize={11} sparkRadius={22} sparkCount={9} duration={450} disabled={parado}>
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="topo">
        <div className="topo-fundo" aria-hidden="true">
          <FaultyTerminal
            scale={1.6}
            digitSize={1.3}
            timeScale={0.35}
            pause={parado}
            scanlineIntensity={0.35}
            glitchAmount={0.8}
            flickerAmount={0.8}
            noiseAmp={0.9}
            curvature={0.12}
            tint="#5B7BD6"
            mouseReact
            mouseStrength={0.25}
            brightness={0.75}
            glow={0.45}
            vignette={0.5}
          />
        </div>

        <div className="topo-conteudo">
          <section className="apresentacao">
            <h1 ref={nomeRef}>
              <VariableProximity
                label="Matheus Cardozo e Silva"
                containerRef={nomeRef}
                fromFontVariationSettings="'wght' 700, 'opsz' 40"
                toFontVariationSettings="'wght' 1000, 'opsz' 144"
                radius={140}
                falloff="exponential"
                className="nome"
              />
            </h1>
            <p className="papel">Desenvolvedor full stack em Jaraguá do Sul</p>
            <p className="resumo">
              Construo interfaces em React e as APIs REST por trás delas. Hoje cuido de duas plataformas SaaS em produção, da
              tela ao banco de dados, e vou até o cliente quando a implantação pede.
            </p>
            <div className="acoes">
              <a className="botao principal" href={CURRICULO} download>
                Baixar currículo
              </a>
              <a className="botao" href={`mailto:${EMAIL}`}>
                Enviar e-mail
              </a>
            </div>
            <p className="links">
              <a href={LINKEDIN} target="_blank" rel="noopener">
                LinkedIn
              </a>
              <a href={GITHUB} target="_blank" rel="noopener">
                GitHub
              </a>
              <a href={WHATSAPP} target="_blank" rel="noopener">
                WhatsApp
              </a>
            </p>
          </section>
          <Terminal />
        </div>
      </header>

      <main id="conteudo">
        <section className="numeros" aria-label="Em números">
          {NUMEROS.map((n) => (
            <div className="numero" key={n.texto}>
              <CountUp to={n.valor} decimals={n.casas} duration={1.6} separator="." className="numero-valor" />
              <p>{n.texto}</p>
            </div>
          ))}
        </section>

        <section className="frase" aria-label="Como eu trabalho">
          <ScrollReveal baseOpacity={0.12} enableBlur blurStrength={6} baseRotation={2} textClassName="frase-texto">
            Construo a tela em React, a API que ela consome e a automação que tira o trabalho repetitivo do caminho da
            equipe. E cuido de tudo isso depois que vai para produção.
          </ScrollReveal>
        </section>

        <section className="bloco" aria-labelledby="t-trajetoria">
          <h2 id="t-trajetoria">Trajetória</h2>
          <div className="linha-tempo" role="list">
            {TRAJETORIA.map((t, i) => (
              <AnimatedContent key={t.empresa} distance={60} direction="horizontal" reverse duration={0.8} delay={i * 0.08} threshold={0.15}>
                <div className="item" role="listitem">
                  <p className="quando">{t.quando}</p>
                  <div>
                    <h3>
                      {t.cargo}, <span className="empresa">{t.empresa}</span>
                    </h3>
                    <ul>
                      {t.itens.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedContent>
            ))}
          </div>
          <p className="formacao">Cursando Análise e Desenvolvimento de Sistemas no SENAI/SC. Inglês básico, português nativo.</p>
        </section>
      </main>

      <section className="faixa-projetos" aria-labelledby="t-projetos">
        <div className="faixa-interna">
          <h2 id="t-projetos">Projetos</h2>
          <div className="projetos">
            {PROJETOS.map((p) => (
              <div key={p.nome} className={p.destaque ? 'projeto-celula grande' : 'projeto-celula'}>
                <SpotlightCard className="projeto" spotlightColor="rgba(240, 178, 58, 0.22)" theme="dark">
                  <h3>{p.nome}</h3>
                  <p>{p.texto}</p>
                  <p className="stack">{p.stack}</p>
                  <p className="projeto-links">
                    {p.nota && <span className="nota">{p.nota}</span>}
                    {p.links?.map(([nome, href]) => (
                      <a key={href} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener">
                        {nome}
                      </a>
                    ))}
                  </p>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bloco solto" aria-labelledby="t-ferramentas">
        <h2 id="t-ferramentas">Com o que trabalho</h2>
        <div className="ferramentas">
          {FERRAMENTAS.map(([area, lista]) => (
            <div key={area}>
              <h3>{area}</h3>
              <p>{lista}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="contato" aria-labelledby="t-contato">
        <h2 id="t-contato">Procurando alguém para o time?</h2>
        <p>Estou aberto a vagas remotas ou presenciais em Jaraguá e região. Me chame por e-mail ou WhatsApp.</p>
        <a className="email" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <p className="links">
          <a href={WHATSAPP} target="_blank" rel="noopener">
            WhatsApp (47) 99655-9713
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <a href={CURRICULO} download>
            Currículo em PDF
          </a>
        </p>
      </footer>
    </ClickSpark>
  )
}
