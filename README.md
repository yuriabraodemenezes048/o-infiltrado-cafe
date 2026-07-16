# O Infiltrado — Site institucional

Site institucional da cafeteria de especialidade **O Infiltrado** (Rio Tavares, Florianópolis — SC).

Feito em **HTML, CSS e JavaScript puro**. Não usa React, build, npm ou banco de dados. Abre direto no navegador e está pronto para publicar no GitHub Pages, Vercel, Netlify ou qualquer hospedagem estática.

> **Slogan:** *Tudo que se bebe brinda.*

---

## 1. Como abrir o projeto

Você tem duas formas:

**a) Abrir direto (mais simples)**
- Dê dois cliques no arquivo **`index.html`**. Ele abre no seu navegador.

**b) Com um servidor local (recomendado para testar o mapa e as fontes)**
- Se tiver o Node instalado, no terminal, dentro da pasta do projeto:
  ```
  npx serve
  ```
  Depois abra o endereço que aparecer (algo como `http://localhost:3000`).

> Observação: o mapa do Google e as fontes precisam de internet para carregar. O restante do site funciona offline.

---

## 2. Onde substituir as imagens

Todas as imagens ficam na pasta **`assets/`**:

```
assets/
├── logo/                       → logotipos (versão clara e escura)
├── icons/                      → ícones e favicon do site
└── images/
    ├── originals/              → fotos originais (não são usadas direto no site)
    └── optimized/              → fotos otimizadas em WebP (essas aparecem no site)
```

Para trocar uma foto:
1. Gere a nova foto em **WebP** (mantendo o mesmo nome de arquivo, ex.: `matcha-latte-800.webp`).
2. Substitua o arquivo dentro de **`assets/images/optimized/`**.
3. Recomenda-se manter as três larguras: `-480`, `-800` e (quando existir) `-1200`.

> As fotos usam proporção vertical (aproximadamente 4:5). Evite esticar imagens horizontais.

**Logotipo:** há duas versões em `assets/logo/`
- `logo-o-infiltrado.png` (traços claros — para fundos escuros)
- `logo-o-infiltrado-charcoal.png` (traços escuros — para fundos claros)

---

## 3. Onde editar textos, links e horários

**Quase tudo que muda no dia a dia está em um único arquivo:**

### 👉 `js/content.js`

Abra esse arquivo em qualquer editor de texto. Lá você edita:

| O que | Onde no arquivo |
|-------|-----------------|
| Nome, slogan | topo do arquivo |
| Telefone | `phoneDisplay` e `phoneLink` |
| Endereço | bloco `address` |
| Instagram | `instagram` |
| Link do Google Maps | `mapsRoute`, `mapEmbed` |
| Horários | bloco `hours` |
| Nota do Google e avaliações | `rating`, `reviewCount`, `reviews` |
| Faixa de preço | `priceRange` |
| Destaques da casa | `highlights` |
| Cardápio | `menu` e `menuCategories` |
| Eventos / experiências | `events` (e a chave `eventsEnabled`) |

**Chaves importantes para exibir/ocultar informações:**

- `eventsEnabled: false` → enquanto `false`, a seção "O que está rolando" mostra só a chamada para o Instagram. Coloque `true` e preencha `events` para exibir a agenda.
- `mondayBrunchConfirmed: false` → não afirme "brunch toda segunda" enquanto não for confirmado.
- `showArborPartner: false` → mantém oculta a foto do café Arbor (marca de terceiro). Só coloque `true` depois de confirmar a parceria.
- `whatsappUrl: ""` → deixe **vazio** enquanto o número não for WhatsApp. Vazio = nenhum botão de WhatsApp aparece.

**Como adicionar um item ao cardápio:** copie um bloco dentro de `menu` e edite. Exemplo:
```js
{ name: "Cold brew", desc: "Café gelado extraído a frio.", category: "casa" },
```
A `category` precisa existir na lista `menuCategories`.

### Antes de publicar em definitivo
Troque o domínio de exemplo pelo seu domínio real em:
- `js/content.js` → `siteUrl`
- `index.html`, `privacidade.html`, `termos.html` → tags `canonical`, `og:url`, `og:image` e o bloco JSON-LD (`SEU-DOMINIO-AQUI.com.br`)
- `robots.txt` e `sitemap.xml`

> Dica: use "localizar e substituir" no editor para trocar `SEU-DOMINIO-AQUI.com.br` de uma vez.

---

## 4. Como subir os arquivos no GitHub

Você **não precisa** saber comandos de Git. Pelo site do GitHub:

1. Crie uma conta em [github.com](https://github.com) (se ainda não tiver).
2. Clique em **New repository** (novo repositório). Dê um nome, ex.: `o-infiltrado-site`.
3. Deixe como **Public** e clique em **Create repository**.
4. Na página do repositório vazio, clique em **"uploading an existing file"**.
5. **Arraste todos os arquivos e pastas** deste projeto para a área de upload
   (inclua `index.html`, as pastas `css`, `js`, `assets`, e os demais arquivos).
6. Clique em **Commit changes**.

Pronto — os arquivos estão no GitHub.

> Se preferir usar o terminal:
> ```
> git init
> git add .
> git commit -m "Site O Infiltrado"
> git branch -M main
> git remote add origin https://github.com/SEU-USUARIO/o-infiltrado-site.git
> git push -u origin main
> ```

---

## 5. Como publicar no Vercel

1. Acesse [vercel.com](https://vercel.com) e entre com sua conta do GitHub.
2. Clique em **Add New… → Project**.
3. Selecione o repositório `o-infiltrado-site`.
4. Em **Framework Preset**, escolha **Other** (é um site estático, sem build).
   - Deixe os campos de build/instalação **em branco**.
5. Clique em **Deploy**.
6. Em poucos segundos o site estará no ar com um endereço `.vercel.app`.

Depois, em **Settings → Domains**, você pode conectar seu domínio próprio
(ex.: `oinfiltrado.com.br`). Lembre de atualizar o `siteUrl` e o `canonical`
para o domínio final (ver seção 3).

> Também funciona em **Netlify** (arraste a pasta no netlify.com/drop) e no
> **GitHub Pages** (Settings → Pages → Branch: main).

---

## Estrutura de arquivos

```
/
├── index.html            → página principal
├── privacidade.html      → política de privacidade
├── termos.html           → termos de uso
├── 404.html              → página de erro
├── README.md             → este arquivo
├── robots.txt            → instruções para buscadores
├── sitemap.xml           → mapa do site para SEO
├── site.webmanifest      → manifesto do app
├── favicon.png           → ícone do site
├── css/
│   └── style.css         → todo o visual
├── js/
│   ├── content.js        → ⭐ conteúdo editável (edite aqui)
│   └── script.js         → interações (menu, status, galeria…)
└── assets/
    ├── logo/             → logotipos
    ├── icons/            → ícones e favicon
    └── images/
        ├── originals/    → fotos originais
        └── optimized/    → fotos usadas no site (WebP)
```

---

## Informações ainda a confirmar

O site foi construído **apenas com dados confirmados**. As informações abaixo
foram deixadas ocultas/configuráveis e só devem ser divulgadas após confirmação
(veja as chaves em `js/content.js`):

- WhatsApp (o telefone é WhatsApp?) → `whatsappUrl`
- Brunch fixo às segundas → `mondayBrunchConfirmed`
- Eventos/experiências ativas → `eventsEnabled` + `events`
- Parceria com a Arbor Coffee Roasters → `showArborPartner`
- Wi‑Fi, reservas, estacionamento, pet friendly, acessibilidade, delivery,
  opções veganas/sem glúten, funcionamento em feriados → bloco `unconfirmed`

---

*O Infiltrado — Rio Tavares · Florianópolis. Tudo que se bebe brinda.*
