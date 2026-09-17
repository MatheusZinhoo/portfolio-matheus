# Portfólio — Matheus Cardozo e Silva

Portfólio pessoal e dez sites de demonstração. HTML, CSS e JavaScript puro:
sem framework, sem build, sem dependência além das fontes do Google Fonts.
Qualquer arquivo abre com dois cliques.

```
.
├─ index.html              portfólio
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
Para atualizar:

```powershell
git add .
git commit -m "o que mudou"
git push
```

## O que trocar antes de divulgar

Em `index.html`: WhatsApp (`5547996559713`, 2 lugares), e-mail, LinkedIn,
GitHub e cidade já estão preenchidos. Revise a lista de ferramentas na seção
`processo.md` e os prazos nas dúvidas.

Nos sites de demonstração: nomes, endereços e preços são fictícios e estão
marcados como tal na barra do rodapé. Conforme fechar trabalhos reais,
substitua um a um.
