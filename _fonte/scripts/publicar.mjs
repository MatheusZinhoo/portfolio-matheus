// Copia a build (dist/) para a raiz do repositório, que é o que o GitHub Pages publica.
// Remove antes os arquivos da build anterior (assets/ e shots/) para não acumular lixo.
// Não mexe em sites/, README.md nem em nada que não venha da build.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const aqui = path.dirname(fileURLToPath(import.meta.url))
const dist = path.resolve(aqui, '..', 'dist')
const raiz = path.resolve(aqui, '..', '..')

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('dist/index.html não existe. Rode "npm run build" antes.')
  process.exit(1)
}

for (const pasta of ['assets', 'shots']) {
  fs.rmSync(path.join(raiz, pasta), { recursive: true, force: true })
}

for (const item of fs.readdirSync(dist)) {
  fs.cpSync(path.join(dist, item), path.join(raiz, item), { recursive: true })
  console.log('copiado:', item)
}
console.log('Pronto. Confira com "git status" e publique com git add, commit e push.')
