import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

export { gsap, ScrollTrigger, SplitText, useGSAP }

// Quem pede menos movimento (inclusive quem desligou as animações do Windows) vê a versão "calma":
// esmaecimentos, partículas lentas e o trace continuam; saem rolagem suave, inclinação 3D e tela presa.
export const MOVIMENTO = { cheio: '(prefers-reduced-motion: no-preference)', calmo: '(prefers-reduced-motion: reduce)' }

export const menosMovimento = () =>
  typeof window !== 'undefined' && window.matchMedia(MOVIMENTO.calmo).matches

// Instância do Lenis (rolagem suave), registrada pelo App quando o movimento está liberado.
let lenis = null
export const registraLenis = (instancia) => {
  lenis = instancia
}

const ALTURA_NAV = 64

export function rolarAte(alvo) {
  const el = typeof alvo === 'string' ? document.querySelector(alvo) : alvo
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: el.id === 'topo' ? 0 : -ALTURA_NAV, duration: 1.4 })
  else el.scrollIntoView({ behavior: menosMovimento() ? 'auto' : 'smooth' })
  // leva o foco junto, para quem navega pelo teclado continuar dali
  if (el.tabIndex < 0) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}

// Rola a página até uma posição em pixels (usado pelas setas da galeria presa).
export function rolarPara(y) {
  if (lenis) lenis.scrollTo(y, { duration: 0.9 })
  else window.scrollTo({ top: y, behavior: 'smooth' })
}

// Para links internos: <a href="#x" onClick={irPara}>
export function irPara(evento) {
  const href = evento.currentTarget.getAttribute('href')
  if (!href?.startsWith('#')) return
  evento.preventDefault()
  rolarAte(href)
  history.replaceState(null, '', href)
}
