import './style.css'
import { BUSINESS, PRODUCTS, QUANTITIES } from './config'
import type { SceneApi } from './scene'

const app = document.querySelector<HTMLDivElement>('#app')
if (!app) throw new Error('App root missing')

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const productOptions = PRODUCTS
  .map((product) => `<option value="${product.id}">${product.name}</option>`)
  .join('')
const quantityOptions = QUANTITIES
  .map((quantity) => `<option value="${quantity.value}">${quantity.label}</option>`)
  .join('')
const productCardsMarkup = PRODUCTS
  .map(
    (product) => `
      <button class="product-card" type="button" data-product-id="${product.id}" aria-pressed="${product.id === PRODUCTS[0].id}" aria-label="Selecionar ${product.name}">
        <span class="product-category">OPÇÃO DE MASSA</span>
        <strong>${product.name}</strong>
        <span class="product-price">${currency.format(product.pricePer500g)} <small>/ 500 g · exemplo</small></span>
      </button>
    `,
  )
  .join('')

app.innerHTML = `
  <a class="skip-link" href="#main">Pular para o conteúdo</a>
  <header class="nav" aria-label="Navegação principal">
    <a class="brand" href="#top" aria-label="${BUSINESS.displayName}, início">
      <span class="brand-mark">MP</span><span class="brand-name">${BUSINESS.displayName}</span>
    </a>
    <nav>
      <a href="#produtos">Massas</a>
      <a href="#como-pedir">Como pedir</a>
    </nav>
    <a class="nav-cta" href="#orcamento">Fazer pedido <span aria-hidden="true">↗</span></a>
  </header>
  <main id="main">
    <section class="hero-section" id="top" aria-labelledby="hero-title">
      <canvas id="scene" role="img" aria-label="Peixes nadando de perfil em um cenário subaquático"></canvas>
      <div class="hero-copy">
        <p class="eyebrow">MASSAS PARA PESCA <span>— ${BUSINESS.city}</span></p>
        <h1 id="hero-title">Vai pescar?<br><em>A massa é com a gente.</em></h1>
        <p class="lede">Se já tem a pescaria em mente, escolha sua massa. Tem desde P22 a P40 e diversas outras opções! Veja os valores de referência e consulte a disponibilidade pelo nosso WhatsApp.</p>
        <a class="primary-button" href="#produtos">Conhecer as massas <span aria-hidden="true">→</span></a>
      </div>
    </section>

    <section class="product-section" id="produtos" aria-labelledby="products-title">
      <p class="eyebrow">OPÇÕES / 01</p>
      <h2 id="products-title">Escolha sua massa</h2>
      <p class="section-intro">Escolha uma opção e monte seu pedido. O valor final e a disponibilidade serão confirmados no nosso WhatsApp.</p>
      <div class="product-grid">${productCardsMarkup}</div>
      <p class="price-note">Os valores abaixo são fictícios e servem só para demonstração. Confirme o preço atualizado e a disponibilidade pelo WhatsApp.</p>
    </section>

    <section class="detail" id="como-pedir" aria-labelledby="detail-title">
      <div>
        <h3 id="detail-title" class="eyebrow">Como funciona?</h3>
      </div>
      <div>
        <h2>Escolheu, enviou, chegou!</h2>
      </div>
      <div class="steps">
        <article><strong>01</strong><h3>📦 Escolha a massa</h3><p>Toque numa opção do nosso catálogo para selecionar a massa que vai pescar seus próximos peixes!</p></article>
        <article><strong>02</strong><h3>⚖️ Informe a quantidade</h3><p>Escolha um dos pesos ou digite outra quantidade em kg.</p></article>
        <article><strong>03</strong><h3>📲 Confirme pelo nosso WhatsApp</h3><p>A mensagem já vai pronta com tudo o que você pediu. É só enviar e esperar nosso atendimento para combinar a coleta ou entrega!</p></article>
      </div>
    </section>

    <section class="proof" aria-labelledby="local-title">
      <p class="eyebrow">POR AQUI / 03</p>
      <h2 id="local-title">Está em ${BUSINESS.city}? Vamos conversar.</h2>
      <p>Quer saber se uma massa ou quantidade está disponível? Chame no WhatsApp. A gente confirma o preço e combina o pedido por lá.</p>
      <a class="primary-button" href="https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(`Olá! Gostaria de consultar as massas para pesca em ${BUSINESS.city}.`)}" target="_blank" rel="noopener noreferrer">
        Conversar no WhatsApp <span aria-hidden="true">↗</span>
      </a>
    </section>

    <section class="quote cta" id="orcamento" aria-labelledby="cta-title">
      <p class="eyebrow">SEU PEDIDO / 04</p>
      <h2 id="cta-title">Escolha a massa e a quantidade.</h2>
      <p class="order-intro">Selecione o produto e o peso. A gente deixa a pergunta pronta para você enviar pelo WhatsApp.</p>
      <form id="quote-form">
        <label for="product-select">Escolha a massa
          <select id="product-select" name="product">${productOptions}</select>
        </label>
        <label for="quantity-select">Escolha a quantidade
          <select id="quantity-select" name="quantity">
            ${quantityOptions}
            <option value="other">Outro</option>
          </select>
        </label>
        <div class="custom-quantity" id="custom-quantity-field" hidden>
          <label for="custom-quantity">Outra quantidade, em kg</label>
          <input id="custom-quantity" name="custom-quantity" type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="Ex.: 3">
        </div>
        <p class="price-summary" id="price-summary" aria-live="polite"></p>
        <a class="primary-button whatsapp-button" id="whatsapp-link" href="#" target="_blank" rel="noopener noreferrer">
          Perguntar se tem <span aria-hidden="true">↗</span>
        </a>
      </form>
      <p class="whatsapp-hint" id="whatsapp-hint" role="status"></p>
    </section>
  </main>
  <footer>
    <a class="brand" href="#top" aria-label="${BUSINESS.displayName}, início">
      <span class="brand-mark">MP</span><span class="brand-name">${BUSINESS.displayName}</span>
    </a>
    <p>Atendimento local em ${BUSINESS.city}.</p>
    <a href="/humans.txt">Sobre o projeto</a>
  </footer>
`

const productSelect = document.querySelector<HTMLSelectElement>('#product-select')
const quantitySelect = document.querySelector<HTMLSelectElement>('#quantity-select')
const customQuantityField = document.querySelector<HTMLDivElement>('#custom-quantity-field')
const customQuantityInput = document.querySelector<HTMLInputElement>('#custom-quantity')
const priceSummary = document.querySelector<HTMLParagraphElement>('#price-summary')
const whatsappLink = document.querySelector<HTMLAnchorElement>('#whatsapp-link')
const whatsappHint = document.querySelector<HTMLParagraphElement>('#whatsapp-hint')
const productCardButtons = document.querySelectorAll<HTMLButtonElement>('[data-product-id]')

if (!productSelect || !quantitySelect || !customQuantityField || !customQuantityInput || !priceSummary || !whatsappLink || !whatsappHint) {
  throw new Error('Order form controls are missing')
}

const updateQuote = () => {
  const product = PRODUCTS.find((item) => item.id === productSelect.value)
  if (!product) throw new Error(`Unknown product: ${productSelect.value}`)

  productCardButtons.forEach((card) => {
    const isSelected = card.dataset.productId === product.id
    card.setAttribute('aria-pressed', String(isSelected))
  })

  const isCustomQuantity = quantitySelect.value === 'other'
  customQuantityField.hidden = !isCustomQuantity
  customQuantityInput.required = isCustomQuantity

  let quantityInGrams: number | null = null
  let quantityLabel = ''
  if (isCustomQuantity) {
    const quantityInKg = customQuantityInput.valueAsNumber
    if (Number.isFinite(quantityInKg) && customQuantityInput.checkValidity()) {
      quantityInGrams = quantityInKg * 1000
      quantityLabel = `${quantityInKg.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} kg`
    }
  } else {
    const quantity = QUANTITIES.find((item) => String(item.value) === quantitySelect.value)
    if (!quantity) throw new Error(`Unknown quantity: ${quantitySelect.value}`)
    quantityInGrams = quantity.value
    quantityLabel = quantity.label
  }

  if (quantityInGrams === null) {
    priceSummary.textContent = `Preço de exemplo por 500 g: ${currency.format(product.pricePer500g)}. Informe o peso em kg para calcular o total de exemplo.`
    whatsappLink.href = '#orcamento'
    whatsappLink.setAttribute('aria-disabled', 'true')
    whatsappLink.tabIndex = -1
    whatsappHint.textContent = 'Informe o peso em kg para preparar sua mensagem.'
    return
  }

  const estimatedTotal = (product.pricePer500g * quantityInGrams) / 500
  priceSummary.textContent = `Preço de exemplo: ${currency.format(product.pricePer500g)} por 500 g. Para ${quantityLabel}, o total de exemplo é ${currency.format(estimatedTotal)}; confirme o valor com a gente.`
  const message = `Olá, eu desejo ${quantityLabel} da ração ${product.name}. Você tem disponível?`
  whatsappLink.href = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`
  whatsappLink.setAttribute('aria-disabled', 'false')
  whatsappLink.removeAttribute('tabindex')
  whatsappLink.setAttribute('aria-label', `Consultar ${quantityLabel} de ${product.name} pelo WhatsApp`)
  whatsappHint.textContent = 'Ao abrir o WhatsApp, confirme o preço atualizado e a disponibilidade.'
}

productSelect.addEventListener('change', updateQuote)
quantitySelect.addEventListener('change', updateQuote)
customQuantityInput.addEventListener('input', updateQuote)
whatsappLink.addEventListener('click', (event) => {
  if (whatsappLink.getAttribute('aria-disabled') === 'true') event.preventDefault()
})
productCardButtons.forEach((card) => {
  card.addEventListener('click', () => {
    productSelect.value = card.dataset.productId ?? ''
    updateQuote()
    document.querySelector('#orcamento')?.scrollIntoView({ behavior: 'smooth' })
    productSelect.focus({ preventScroll: true })
  })
})
updateQuote()

let sceneApi: SceneApi | null = null
const canvas = document.querySelector<HTMLCanvasElement>('#scene')
if (canvas) {
  void import('./scene')
    .then(({ createScene }) => {
      sceneApi = createScene(canvas)
      sceneApi?.setTier('high')
    })
    .catch(() => {
      canvas.hidden = true
    })
}

const updateScroll = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight
  const progress = max > 0 ? window.scrollY / max : 0
  sceneApi?.setScroll(progress)
}
window.addEventListener('scroll', updateScroll, { passive: true })
updateScroll()
