import { useEffect, useRef } from 'react'
import { menosMovimento } from '../lib/motion.js'

// Campo de partículas em WebGL2: uma malha de pontos ondulando como um "chão" que some no horizonte.
// O ponteiro levanta uma onda no ponto do chão que está embaixo dele.
// Sem bibliotecas: um vertex shader calcula tudo, o JS só passa tempo e ponteiro.

const COLUNAS = 180
const LINHAS = 90

const VS = `#version 300 es
precision highp float;
in vec2 a_pos;
uniform float u_t;
uniform float u_aspect;
uniform float u_dpr;
uniform vec2 u_olhar;   // ponteiro suavizado, -1..1 (paralaxe da câmera)
uniform vec3 u_toque;   // x, z no chão e força da onda do ponteiro
out float v_alpha;
out vec3 v_cor;

void main() {
  float x = a_pos.x * 7.0;
  float z = 2.6 + (a_pos.y * 0.5 + 0.5) * 9.0;
  float t = u_t;
  float h = sin(x * 0.9 + t * 0.55) * 0.24
          + cos(z * 0.8 - t * 0.42) * 0.2
          + sin((x * 0.5 + z * 0.7) + t * 0.3) * 0.16;
  float d = distance(vec2(x, z), u_toque.xy);
  float onda = exp(-d * d * 0.35) * u_toque.z;
  h += onda * (0.55 + 0.25 * sin(d * 3.2 - t * 3.0));

  float y = -1.6 + h - u_olhar.y * 0.12;
  x += u_olhar.x * 0.35 * (z / 6.0);
  float f = 1.7;
  gl_Position = vec4(x * f / (z * u_aspect), y * f / z + 0.02, 0.0, 1.0);
  gl_PointSize = clamp(12.0 / z, 1.1, 4.2) * u_dpr;

  // smoothstep precisa de borda0 < borda1; "1.0 -" inverte o sentido
  float perto = (1.0 - smoothstep(4.0, 11.6, z)) * smoothstep(2.6, 3.6, z);
  float borda = 1.0 - smoothstep(0.7, 1.0, abs(a_pos.x));
  v_alpha = perto * borda * clamp(0.4 + (h + 0.3) * 1.0 + onda * 0.8, 0.0, 1.0);
  vec3 indigo = vec3(0.49, 0.52, 1.0);
  vec3 ciano = vec3(0.30, 0.84, 0.94);
  v_cor = mix(indigo, ciano, clamp(a_pos.x * 0.5 + 0.5 + h * 0.6, 0.0, 1.0)) + onda * 0.35;
}`

const FS = `#version 300 es
precision mediump float;
in float v_alpha;
in vec3 v_cor;
out vec4 cor;
void main() {
  float r = length(gl_PointCoord - 0.5);
  cor = vec4(v_cor, (1.0 - smoothstep(0.05, 0.5, r)) * v_alpha);
}`

function compila(gl, tipo, fonte) {
  const s = gl.createShader(tipo)
  gl.shaderSource(s, fonte)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
  return s
}

export default function Particulas() {
  const tela = useRef(null)

  useEffect(() => {
    const canvas = tela.current
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: false })
    if (!gl) return

    let prog
    try {
      prog = gl.createProgram()
      gl.attachShader(prog, compila(gl, gl.VERTEX_SHADER, VS))
      gl.attachShader(prog, compila(gl, gl.FRAGMENT_SHADER, FS))
      gl.linkProgram(prog)
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog))
    } catch (e) {
      console.warn('Partículas desligadas:', e)
      return
    }

    const pontos = new Float32Array(COLUNAS * LINHAS * 2)
    let k = 0
    for (let j = 0; j < LINHAS; j++) {
      for (let i = 0; i < COLUNAS; i++) {
        pontos[k++] = (i / (COLUNAS - 1)) * 2 - 1
        pontos[k++] = (j / (LINHAS - 1)) * 2 - 1
      }
    }
    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, pontos, gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    gl.useProgram(prog)
    const u = (n) => gl.getUniformLocation(prog, n)
    const uT = u('u_t')
    const uAspect = u('u_aspect')
    const uDpr = u('u_dpr')
    const uOlhar = u('u_olhar')
    const uToque = u('u_toque')
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE)
    gl.clearColor(0, 0, 0, 0)

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const ajusta = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr))
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
      gl.uniform1f(uAspect, w / h)
      gl.uniform1f(uDpr, dpr)
    }
    ajusta()
    const ro = new ResizeObserver(ajusta)
    ro.observe(canvas)

    // ponteiro: alvo (cru) e valor suavizado que vai para o shader
    const alvo = { x: 0, y: 0, ativo: 0, cx: 0, cy: 0 }
    const atual = { x: 0, y: 0, tx: 0, tz: 6, forca: 0 }
    const move = (e) => {
      const r = canvas.getBoundingClientRect()
      alvo.cx = ((e.clientX - r.left) / r.width) * 2 - 1
      alvo.cy = -(((e.clientY - r.top) / r.height) * 2 - 1)
      alvo.x = alvo.cx
      alvo.y = alvo.cy
      alvo.ativo = e.clientY < r.bottom && e.clientY > r.top ? 1 : 0
    }
    window.addEventListener('pointermove', move, { passive: true })

    let t = 0
    let antes = performance.now()
    let quadro = 0
    let rodando = false

    // no modo calmo o mar de pontos continua, só que bem mais devagar
    const velocidade = menosMovimento() ? 0.35 : 1

    const desenha = () => {
      const agora = performance.now()
      const dt = Math.min(0.05, (agora - antes) / 1000)
      antes = agora
      t += dt * velocidade
      const s = 1 - Math.pow(0.001, dt) // suavização independente de fps
      atual.x += (alvo.x - atual.x) * s * 0.6
      atual.y += (alvo.y - atual.y) * s * 0.6
      // onde o raio do ponteiro encontra o chão (y ≈ -1.6): z = -1.6·f / (ndcY - 0.02)
      const f = 1.7
      const ny = alvo.cy - 0.02
      let forcaAlvo = 0
      if (alvo.ativo && ny < -0.02) {
        const z = (-1.6 * f) / ny
        const x = (alvo.cx * z * (canvas.width / canvas.height)) / f
        if (z < 12) {
          atual.tx += (x - atual.tx) * s
          atual.tz += (z - atual.tz) * s
          forcaAlvo = 1
        }
      }
      atual.forca += (forcaAlvo - atual.forca) * s * 0.35

      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1f(uT, t)
      gl.uniform2f(uOlhar, atual.x, atual.y)
      gl.uniform3f(uToque, atual.tx, atual.tz, atual.forca)
      gl.drawArrays(gl.POINTS, 0, COLUNAS * LINHAS)
      if (rodando) quadro = requestAnimationFrame(desenha)
    }

    const liga = () => {
      if (rodando) return
      rodando = true
      antes = performance.now()
      quadro = requestAnimationFrame(desenha)
    }
    const desliga = () => {
      rodando = false
      cancelAnimationFrame(quadro)
    }

    // só anima quando o topo está visível e a aba está aberta: poupa bateria e memória
    let naTela = true
    const io = new IntersectionObserver(([e]) => {
      naTela = e.isIntersecting
      if (naTela && !document.hidden) liga()
      else desliga()
    })
    io.observe(canvas)
    const aba = () => (document.hidden || !naTela ? desliga() : liga())
    document.addEventListener('visibilitychange', aba)

    liga()

    return () => {
      desliga()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', aba)
      window.removeEventListener('pointermove', move)
      gl.deleteBuffer(buf)
      gl.deleteVertexArray(vao)
      gl.deleteProgram(prog)
    }
  }, [])

  return <canvas ref={tela} className="particulas" aria-hidden="true" />
}
