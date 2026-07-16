/* =============================================================
   O INFILTRADO — CONFIGURAÇÃO DE CONTEÚDO
   -------------------------------------------------------------
   Este é o único arquivo que você precisa editar para atualizar
   as informações do site (textos dinâmicos, cardápio, eventos,
   horários, contatos e ajustes de exibição).

   Como funciona:
   - Tudo abaixo é lido pelo arquivo js/script.js e aplicado na página.
   - Não é necessário mexer no HTML nem no CSS para as tarefas do dia a dia.
   - Depois de editar, basta salvar e recarregar o site.
   ============================================================= */

window.SITE = {

  /* ----- IDENTIDADE ----- */
  name: "O Infiltrado",
  legalName: "O Infiltrado Café",
  category: "Cafeteria de especialidade",
  slogan: "Tudo que se bebe brinda.",

  /* ----- ENDEREÇO DO SITE (SEO) -----
     IMPORTANTE: troque pelo domínio real ANTES de publicar em definitivo.
     É usado no canonical, no Open Graph, no sitemap e no JSON-LD. */
  siteUrl: "https://o-infiltrado-cafe.com.br",

  /* ----- CONTATO ----- */
  phoneDisplay: "(48) 99113-1738",
  phoneLink: "tel:+5548991131738",

  address: {
    street: "Servidão Aguiar, 37",
    district: "Rio Tavares",
    city: "Florianópolis",
    state: "SC",
    zip: "88048-381",
    country: "BR"
  },

  /* ----- LINKS ----- */
  instagram: "https://www.instagram.com/_oinfiltrado/",
  instagramHandle: "@_oinfiltrado",

  // Rota no Google Maps (abre direto a navegação para o endereço)
  mapsRoute: "https://www.google.com/maps/dir/?api=1&destination=Servid%C3%A3o+Aguiar,+37,+Rio+Tavares,+Florian%C3%B3polis+-+SC,+88048-381",
  // Busca / avaliações no Google (não temos link direto de reviews)
  mapsSearch: "https://www.google.com/maps/search/?api=1&query=O+Infiltrado+Caf%C3%A9+Rio+Tavares+Florian%C3%B3polis",

  // Mapa incorporado (embed gratuito, sem API paga)
  mapEmbed: "https://www.google.com/maps?q=Servid%C3%A3o+Aguiar,+37,+Rio+Tavares,+Florian%C3%B3polis+-+SC,+88048-381&output=embed",

  // WhatsApp: deixe VAZIO enquanto não for confirmado que o número é WhatsApp.
  // Se ficar vazio, nenhum botão de WhatsApp aparece no site.
  whatsappUrl: "",

  /* ----- REPUTAÇÃO ----- */
  rating: "5,0",
  reviewCount: 85,
  priceRange: "R$ 20–40 por pessoa",
  priceRangeShort: "R$ 20–40",

  /* ----- SERVIÇOS CONFIRMADOS ----- */
  services: [
    "Refeição no local",
    "Retirada na porta"
  ],

  /* ----- HORÁRIOS -----
     Fuso: America/Sao_Paulo. Use 0 = domingo ... 6 = sábado.
     open/close em minutos a partir da meia-noite (8h30 = 510, 17h = 1020).
     Dia fechado: closed: true. */
  timezone: "America/Sao_Paulo",
  hours: [
    { day: 0, label: "Domingo",       closed: true },
    { day: 1, label: "Segunda-feira", open: 510, close: 1020 },
    { day: 2, label: "Terça-feira",   open: 510, close: 1020 },
    { day: 3, label: "Quarta-feira",  open: 510, close: 1020 },
    { day: 4, label: "Quinta-feira",  open: 510, close: 1020 },
    { day: 5, label: "Sexta-feira",   open: 510, close: 1020 },
    { day: 6, label: "Sábado",        closed: true }
  ],
  hoursNote: "Horários sujeitos a alterações em feriados.",

  /* ----- COORDENADAS -----
     Não inventamos coordenadas. Preencha lat/lng somente com valores
     confiáveis; enquanto forem null, não entram no JSON-LD. */
  geo: { lat: null, lng: null },

  /* ----- DESTAQUES DA CASA ("Do balcão para a mesa") -----
     Itens conhecidos e recorrentes. Sem preços inventados. */
  highlights: [
    { name: "Espresso",        note: "A base de tudo, extraída na hora." },
    { name: "Cafés filtrados", note: "Coados com calma, método na medida." },
    { name: "Cappuccino",      note: "Espresso e leite vaporizado, textura macia." },
    { name: "Matcha latte",    note: "Batido na hora com batedor de bambu.", image: "assets/images/optimized/matcha-latte" },
    { name: "Chás",            note: "Para desacelerar entre uma conversa e outra." },
    { name: "Pão de queijo",   note: "Clássico quentinho para acompanhar." },
    { name: "Brownie da casa", note: "O docinho que combina com café." },
    { name: "Brunch e especiais", note: "Pratos autorais que mudam conforme o dia." }
  ],
  highlightsNote: "Os itens podem variar de acordo com o dia e com os especiais da casa.",

  /* ----- CARDÁPIO -----
     O cardápio completo ainda não foi fornecido. Abaixo estão apenas os
     itens conhecidos, sem preços. Para adicionar um item novo, copie um
     bloco e edite. Campos: name, desc, category, price (opcional),
     featured (opcional), available (opcional). Categorias devem existir
     na lista "menuCategories" abaixo.

     >>> ATUALIZE AQUI quando o cardápio oficial chegar. <<< */
  menuCategories: [
    { id: "cafes",     label: "Cafés" },
    { id: "filtrados", label: "Filtrados" },
    { id: "casa",      label: "Bebidas da casa" },
    { id: "comer",     label: "Para comer" },
    { id: "brunch",    label: "Brunch e especiais" }
  ],
  menu: [
    { name: "Espresso",         desc: "Curto, encorpado, extraído na hora.",            category: "cafes",     featured: true },
    { name: "Cappuccino",       desc: "Espresso, leite vaporizado e textura aveludada.", category: "cafes" },
    { name: "Café coado",       desc: "Filtrado com calma, método na medida do grão.",   category: "filtrados", featured: true },
    { name: "Filtrado do dia",  desc: "O café que está passando hoje no balcão.",        category: "filtrados", available: "Varia conforme o dia" },
    { name: "Matcha latte",     desc: "Matcha batido na hora com batedor de bambu.",     category: "casa",      featured: true },
    { name: "Chás",             desc: "Seleção para desacelerar sem pressa.",            category: "casa" },
    { name: "Pão de queijo",    desc: "Clássico quentinho para acompanhar o café.",      category: "comer" },
    { name: "Brownie da casa",  desc: "Docinho da casa que combina com espresso.",       category: "comer" },
    { name: "Brunch e especiais", desc: "Pratos autorais que mudam conforme o dia.",     category: "brunch",    available: "Varia conforme o dia" }
  ],
  menuNote: "Cardápio ilustrativo com itens recorrentes da casa. Disponibilidade e novidades variam conforme o dia — acompanhe o Instagram.",

  /* ----- EVENTOS / "O que está rolando" -----
     Enquanto eventsEnabled = false, o site mostra apenas a chamada para o
     Instagram (nenhum evento antigo aparece como se fosse atual).
     Para ativar: coloque eventsEnabled: true e preencha "events". */
  eventsEnabled: false,
  mondayBrunchConfirmed: false, // não afirmar "brunch toda segunda" enquanto false
  events: [
    // Exemplo de estrutura (mantenha eventsEnabled: false até confirmar):
    // { title: "Brunch de sábado", date: "2026-08-10", time: "09h–13h", desc: "Menu especial da casa." }
  ],
  eventsEmptyMessage: "Tem sempre algo sendo preparado por aqui. Acompanhe o Instagram para descobrir os próximos encontros, brunches e especiais.",

  /* ----- PARCEIRO ARBOR -----
     A foto do café Arbor tem marca de terceiro visível. Só exibir depois
     que o proprietário confirmar a parceria/fornecimento. */
  showArborPartner: false,

  /* ----- AVALIAÇÕES (trechos reais, sem nomes/fotos inventados) ----- */
  reviews: [
    { text: "Um lugar que vale a visita para apreciar bons momentos e ótimos cafés.", source: "Avaliação no Google" },
    { text: "Café de especialidade, atendimento excelente e comida deliciosa.",       source: "Avaliação no Google" },
    { text: "Um cantinho cercado de árvores, com música boa e café impecável.",        source: "Avaliação no Google" }
  ],

  /* ----- INFORMAÇÕES AINDA NÃO CONFIRMADAS -----
     Mantidas ocultas no site. Só troque para true quando for confirmado.
     (Estas flags existem para evitar afirmar algo que não foi verificado.) */
  unconfirmed: {
    wifi: false,
    reservas: false,
    estacionamento: false,
    petFriendly: false,
    acessibilidade: false,
    delivery: false,
    vegano: false,
    semGluten: false,
    feriados: false
  }
};
