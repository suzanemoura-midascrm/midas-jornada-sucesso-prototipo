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
export type Statuses = Partial<Record<string, MissionStatus>>
export type Demo = 'first' | 'new' | 'partial' | 'running' | 'finished'
export const demoOptions: { id: Demo; label: string }[] = [
  { id: 'first', label: 'Primeiro acesso' },
  { id: 'new', label: 'Cliente novo · 0%' },
  { id: 'partial', label: 'Cliente existente · 18%' },
  { id: 'running', label: 'Em andamento · 38%' },
  { id: 'finished', label: 'Jornada concluída · 100%' },
]

export function fixture(demo: Demo): Statuses {
  if (demo === 'new') return {}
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
