# 🏁 Feliz Aniversário, Maria Eduarda!

Site especial de aniversário criado para a **Maria Eduarda Germojeschi**, com tema de
Fórmula 1 (largada, P1, boxes) e um toque mais doce pra combinar com o lado gentil e
engraçado dela: Tiana, lírios e um KitKat de brinde. 💙

## ✨ O que tem no site

- **Abertura com luzes de largada** — a página só "começa" quando as 5 luzes apagam,
  igual numa largada de F1 (com confete na hora certa 🎉)
- **Ficha da aniversariante** — personalidade, piloto favorito (Max Verstappen), cores,
  doce, flor e princesa favoritos
- **Seção Fórmula 1** — dedicada à paixão dela pelo esporte
- **Seção Tiana / Lírio** — o lado doce e gentil dela
- **Galeria de fotos** — com zoom ao clicar
- **Mensagem de aniversário** — assinada por você
- 100% responsivo (funciona bem no celular) e respeita configurações de acessibilidade
  (como "reduzir movimento")

## 🗂️ Estrutura do projeto

```
aniversario-maria-eduarda/
├── index.html          → estrutura e conteúdo da página
├── css/
│   └── style.css        → todo o visual (cores, tipografia, animações)
├── js/
│   └── script.js         → luzes de largada, confete, scroll e galeria
├── images/
│   ├── davi-estudando.jpg
│   └── davi-aventura.jpg
├── .gitignore
└── README.md
```

## 🚀 Como visualizar

Não precisa instalar nada. Só abrir o `index.html` no navegador (duplo clique já funciona).

Se preferir rodar com um servidor local (opcional, mas evita alguns probleminhas de
cache do navegador):

```bash
# dentro da pasta do projeto
python -m http.server 8000
```

Depois é só acessar `http://localhost:8000` no navegador. Se usar VS Code, a extensão
**Live Server** também funciona bem.

## 🎨 Personalizando

- **Textos**: todo o conteúdo está direto no `index.html`, dentro das tags `<p>`, `<h1>`,
  `<h2>` etc. — é só editar.
- **Cores**: estão centralizadas no topo do `css/style.css`, dentro de `:root { ... }`.
  Troque os valores hexadecimais das variáveis (`--blue`, `--yellow`, etc.) pra ajustar os tons.
- **Idade / data**: não coloquei a idade nem a data exata de propósito (você não me
  passou essa informação) — dá pra acrescentar facilmente no `<h1>` ou no `.hero-subtitle`
  do `index.html`, ali no início da seção `<header class="hero">`.
- **Fotos**: troque os arquivos dentro de `images/` (mantendo os mesmos nomes, ou
  atualizando os caminhos correspondentes no `index.html`).
- **Assinatura**: coloquei "Davi" no fechamento da mensagem — troque em `.signature`
  no `index.html` se quiser outro nome ou apelido.

## 🌐 Publicando no GitHub Pages

1. Crie um repositório novo no GitHub e suba esses arquivos:
   ```bash
   git init
   git add .
   git commit -m "primeiro commit: site de aniversário"
   git branch -M main
   git remote add origin <url-do-seu-repositorio>
   git push -u origin main
   ```
2. No repositório, vá em **Settings → Pages**.
3. Em **Source**, selecione a branch `main` e a pasta `/ (root)`.
4. Salve e aguarde alguns minutos — o link vai aparecer ali mesmo, pronto pra você
   mandar pra Maria Eduarda. 🎉

## 🛠️ Tecnologias

- HTML5 semântico
- CSS3 (variáveis, grid, flexbox, animações)
- JavaScript puro (sem frameworks nem bibliotecas externas)
- Fontes: [Titillium Web](https://fonts.google.com/specimen/Titillium+Web) (títulos) e
  [Poppins](https://fonts.google.com/specimen/Poppins) (texto), via Google Fonts

## 📌 Observações

- As fotos em `images/` são pessoais — sinta-se à vontade pra trocar pelas suas.
- Este projeto não usa nenhuma biblioteca ou dependência externa além das fontes.
