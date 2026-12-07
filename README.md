# Portfólio — Matheus Cardozo e Silva

Portfólio pessoal e dez sites de demonstração.

O portfólio é feito em React + Vite, com animações em GSAP (ScrollTrigger,
SplitText), rolagem suave com Lenis e o campo de partículas do topo em WebGL2
puro. O código-fonte fica em `_fonte/`; a raiz do repositório guarda só a build
publicada. Os sites de demonstração continuam em HTML, CSS e JavaScript puro.

## Mexer no portfólio

```powershell
cd _fonte
npm install
npm run dev        # abre em http://localhost:5173
```

Os textos (experiência, projetos, fluxos do trace) ficam todos em
`_fonte/src/data.js`. Para publicar a versão nova:

```powershell
npm run publicar   # gera a build e copia para a raiz do repositório
cd ..
git add .
git commit -m "o que mudou"
git push
```

## Estrutura

```
.
├─ _fonte/                 código do portfólio (React + Vite)
├─ index.html, assets/     build publicada (gerada por npm run publicar)
├─ shots/                  capturas dos sites usadas na galeria
├─ sites/                  cada pasta é um site independente
│  ├─ casa-ipe/            Casa Ipê — salão de beleza
│  ├─ forno-lima/          Forno Lima — pizzaria com delivery
│  ├─ vale-auto/           Vale Auto — oficina mecânica
│  ├─ forja-academia/      Forja — academia
│  ├─ bom-faro/            Bom Faro — pet shop
│  ├─ studio-nina/         Studio Nina — unhas e cílios
│  ├─ clinica-serena/      Clínica Serena — estética
│  ├─ torra-nove/          Torra Nove — cafeteria
│  ├─ corte-reto/          Corte Reto — painel de gestão de barbearia
│  └─ agenda-no-zap/       Agenda no Zap — bot de WhatsApp
└─ README.md
```

Cada pasta em `sites/` tem o seu próprio `index.html` e não depende de nada
fora dela. É por isso que dá para publicar cada uma como um site separado,
com endereço próprio, em vez de um caminho longo dentro do portfólio.

## Publicar cada demonstração com endereço próprio (Netlify)

Uma vez, para instalar e entrar:

```powershell
npm install -g netlify-cli
netlify login
```

Depois, para cada pasta:

```powershell
netlify deploy --prod --dir=sites/casa-ipe
```

Na primeira vez ele pergunta se é um site novo e qual o nome. O nome vira o
endereço: `casa-ipe` gera `casa-ipe.netlify.app`.

## Publicar o portfólio no GitHub Pages

Já está publicado em `https://matheuszinhoo.github.io/portfolio-matheus/`.
Veja "Mexer no portfólio" acima: `npm run publicar` e depois `git push`.

## O que trocar antes de divulgar

Contatos (WhatsApp, e-mail, LinkedIn, GitHub) ficam no topo de
`_fonte/src/data.js`. Se mudar algum site de demonstração, refaça a captura
dele em `_fonte/public/shots/` (imagem .webp de 800 px de largura).

Nos sites de demonstração: nomes, endereços e preços são fictícios e estão
marcados como tal na barra do rodapé. Conforme fechar trabalhos reais,
substitua um a um.
