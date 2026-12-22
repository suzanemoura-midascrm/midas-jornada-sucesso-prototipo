export type MissionStatus = 'pending' | 'active' | 'done' | 'na' | 'skipped'
export type Mission = {
  id: string
  name: string
  weight: number
  benefit?: string
  demo?: boolean
  optional?: boolean
}

export const stages: { name: string; limit: number; missions: Mission[] }[] = [
  { name: 'Fundação', limit: 25, missions: [
    { id: 'branches', name: 'Filiais e Contatos', weight: 6 },
    { id: 'google', name: 'Google Meu Negócio', weight: 6 },
    { id: 'social', name: 'Redes Sociais', weight: 7, benefit: 'Facilite o acesso dos visitantes aos perfis oficiais da sua imobiliária.', demo: true },
    { id: 'watermark', name: "Marca d'água", weight: 6 },
  ] },
  { name: 'Vitrine e conteúdo', limit: 50, missions: [
    { id: 'listing', name: 'Imóveis e integração CRM Midas', weight: 3 },
    { id: 'developments', name: 'Condomínios e Lançamentos', weight: 3 },
    { id: 'banner', name: 'Banner', weight: 3 },
    { id: 'featured', name: 'Imóveis em Destaque', weight: 3, benefit: 'Valorize sua carteira exibindo imóveis selecionados na página inicial do site.', demo: true },
    { id: 'lists', name: 'Listas Personalizadas', weight: 2 },
    { id: 'links', name: 'Links Rápidos', weight: 2, benefit: 'Ajude os visitantes a encontrar as seções mais úteis do site.', optional: true },
    { id: 'mosaic', name: 'Mosaico', weight: 3 },
    { id: 'pages', name: 'Menu e Páginas Internas', weight: 3 },
    { id: 'locations', name: 'Bairros e Cidades', weight: 3 },
  ] },
  { name: 'Captação de leads', limit: 75, missions: [
    { id: 'email', name: 'E-mail corporativo', weight: 5 },
    { id: 'whatsapp', name: 'Regras do WhatsApp', weight: 4, benefit: 'Encaminhe os contatos do site para o número certo da sua equipe.', demo: true },
    { id: 'forms', name: 'Regras dos Formulários', weight: 4 },
    { id: 'calculator', name: 'Calculadora de Avaliação', weight: 4 },
    { id: 'popup', name: 'Pop-up', weight: 4 },
    { id: 'landing', name: 'Landing Pages', weight: 4 },
  ] },
  { name: 'Visibilidade e Portais', limit: 90, missions: [
    { id: 'seo', name: 'SEO Personalizado', weight: 4, benefit: 'Ajude os buscadores a entender o conteúdo das páginas do seu site.' },
    { id: 'tracking', name: 'Códigos, Tags e Pixels', weight: 4 },
    { id: 'portals', name: 'Portais e Seleção de Imóveis', weight: 4 },
    { id: 'blog', name: 'Blog', weight: 3 },
  ] },
  { name: 'Autoridade e recursos avançados', limit: 100, missions: [
    { id: 'reviews', name: 'Depoimentos', weight: 2, benefit: 'Dê mais confiança a novos clientes mostrando experiências de quem já foi atendido.' },
    { id: 'brokers', name: 'Páginas de Corretores', weight: 2 },
    { id: 'poi', name: 'Pontos de Interesse', weight: 2 },
    { id: 'finance', name: 'Financeiras e Índices', weight: 1 },
    { id: 'parameters', name: 'Parâmetros do Site', weight: 2 },
    { id: 'logo', name: 'Logotipo da imobiliária', weight: 1 },
  ] },
]

export const missions = stages.flatMap((stage) => stage.missions)

export const guidance: Record<string, { benefit: string; steps: string[] }> = Object.fromEntries(
  [
    ['branches', 'Facilite o contato com a unidade certa.', 'Confira endereços, telefones e horários.', 'Atualize as informações das filiais no site.'],
    ['google', 'Ajude clientes a encontrar a imobiliária nas buscas e no mapa.', 'Revise o nome, o endereço e o telefone do perfil da empresa.', 'Confira se o endereço do site está correto no perfil.'],
    ['social', '', 'Revise o link dos perfis oficiais.', 'Salve a configuração e confira os links no site.'],
    ['watermark', 'Identifique a origem das fotos dos imóveis.', 'Prepare a marca da imobiliária com fundo transparente.', 'Confira o tamanho e a posição nas fotos de exemplo.'],
    ['listing', 'Mantenha a oferta de imóveis atualizada no site.', 'Revise os imóveis disponíveis no CRM Midas.', 'Confira se os anúncios corretos aparecem no site.'],
    ['developments', 'Facilite a descoberta de empreendimentos e lançamentos.', 'Revise fotos, informações e localização.', 'Confira quais empreendimentos devem ser publicados.'],
    ['banner', 'Dê destaque às mensagens mais importantes da página inicial.', 'Escolha a imagem e o texto da campanha.', 'Confira o destino do banner e a leitura no celular.'],
    ['featured', '', 'Escolha um imóvel disponível para a vitrine.', 'Salve e confira como ele aparece na página inicial.'],
    ['lists', 'Agrupe imóveis em seleções úteis para diferentes perfis de clientes.', 'Defina um tema e selecione os imóveis.', 'Use um título que deixe claro o conteúdo da lista.'],
    ['links', '', 'Identifique os atalhos mais úteis para os visitantes.', 'Confira os nomes e destinos antes de publicar.'],
    ['mosaic', 'Apresente categorias e imóveis em um formato visual fácil de explorar.', 'Escolha as imagens e os destinos dos blocos.', 'Revise a organização do mosaico no celular.'],
    ['pages', 'Ajude os visitantes a encontrar as informações do site.', 'Agrupe as páginas em itens de menu claros.', 'Teste os links e remova atalhos antigos.'],
    ['locations', 'Mostre com clareza as regiões atendidas pela imobiliária.', 'Revise os nomes de bairros e cidades.', 'Confira se os imóveis estão associados às regiões certas.'],
    ['email', 'Ofereça um endereço profissional para o atendimento.', 'Confirme qual caixa de e-mail recebe os contatos.', 'Faça um envio de teste e confira o recebimento.'],
    ['whatsapp', '', 'Confirme o número de atendimento com DDD.', 'Salve e teste o botão de contato no site.'],
    ['forms', 'Direcione os formulários do site para a equipe certa.', 'Confira os campos e os destinatários de cada formulário.', 'Envie um contato de teste e valide o recebimento.'],
    ['calculator', 'Ajude os visitantes a iniciar uma consulta de avaliação.', 'Revise os campos exibidos no formulário.', 'Teste o envio de uma solicitação.'],
    ['popup', 'Destaque um aviso ou campanha sem atrapalhar a navegação.', 'Defina a mensagem e em quais páginas ela deve aparecer.', 'Confira se o aviso pode ser fechado no celular.'],
    ['landing', 'Crie uma página dedicada para cada campanha.', 'Defina o objetivo, a oferta e a ação principal.', 'Teste os links ou o formulário antes de divulgar.'],
    ['seo', '', 'Revise os títulos e as descrições das páginas principais.', 'Use termos que descrevam a página e sua região de atuação.'],
    ['tracking', 'Acompanhe interações relevantes nas campanhas do site.', 'Confira as tags das ferramentas autorizadas.', 'Valide o registro dos eventos e respeite o consentimento.'],
    ['portals', 'Mantenha a seleção de imóveis dos portais alinhada ao seu estoque.', 'Escolha os anúncios que devem ser enviados.', 'Revise a disponibilidade e os dados publicados nos portais.'],
    ['blog', 'Responda dúvidas dos clientes com conteúdo útil.', 'Escolha um tema e prepare um artigo.', 'Revise o texto e os links antes de publicar.'],
    ['reviews', '', 'Selecione depoimentos com autorização de publicação.', 'Confira os nomes e revise como os relatos serão exibidos.'],
    ['brokers', 'Apresente a equipe e facilite o contato com cada corretor.', 'Revise a foto, a apresentação e o contato de cada profissional.', 'Confira quais perfis devem aparecer no site.'],
    ['poi', 'Ajude os visitantes a conhecer os arredores dos imóveis.', 'Selecione serviços e referências relevantes na região.', 'Confira os nomes e as localizações exibidas.'],
    ['finance', 'Disponibilize referências atualizadas para consultas financeiras.', 'Confira as fontes, os índices e as instituições exibidas.', 'Revise as informações e suas datas de atualização.'],
    ['parameters', 'Mantenha os dados gerais do site consistentes.', 'Revise as preferências e informações da imobiliária.', 'Confira as páginas afetadas antes de publicar mudanças.'],
    ['logo', 'Mantenha a identidade da imobiliária consistente no site.', 'Selecione o arquivo atualizado do logotipo.', 'Confira a legibilidade em telas pequenas e fundos claros.'],
  ].map(([id, benefit, ...steps]) => [id, { benefit, steps }]),
)

export type Statuses = Partial<Record<string, MissionStatus>>
export type Demo = 'first' | 'new' | 'partial' | 'running' | 'finished'
export const demoOptions: { id: Demo; label: string }[] = [
  { id: 'first', label: 'Primeiro acesso · 0%' },
  { id: 'new', label: 'Cliente novo · 0%' },
  { id: 'partial', label: 'Cliente existente · 18%' },
  { id: 'running', label: 'Em andamento · 38%' },
  { id: 'finished', label: 'Jornada concluída · 100%' },
]

export function fixture(demo: Demo): Statuses {
  if (demo === 'first' || demo === 'new') return {}
  if (demo === 'partial') return { branches: 'done', google: 'done', watermark: 'done', social: 'active' }
  if (demo === 'finished') return Object.fromEntries(missions.map((mission) => [mission.id, 'done']))
  return {
    branches: 'done', google: 'done', social: 'done', watermark: 'done',
    listing: 'done', developments: 'done', banner: 'done', lists: 'na', links: 'skipped', featured: 'active',
  }
}

// Pesos ilustrativos para os cenários do protótipo; não são regras de elegibilidade.
export const resolved = (status?: MissionStatus) => status === 'done' || status === 'na' || status === 'skipped'
export const progressOf = (statuses: Statuses) => missions.reduce((total, mission) => total + (resolved(statuses[mission.id]) ? mission.weight : 0), 0)
export const currentStage = (statuses: Statuses) => stages.findIndex((stage) => stage.missions.some((mission) => !resolved(statuses[mission.id])))
