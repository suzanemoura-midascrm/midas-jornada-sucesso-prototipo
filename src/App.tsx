import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Icon, JourneyArt } from './Icons'
import type { IconName } from './Icons'
import { currentStage, demoOptions, fixture, missions, progressOf, resolved, stages } from './journey-data'
import type { Demo, Mission, MissionStatus, Statuses } from './journey-data'

const outline = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#a6b1bb] bg-white px-4 font-semibold text-ink hover:bg-[#eef3f7]'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-amber-midas px-5 font-bold text-[#291908] hover:bg-[#ffad45]'
const accentLink = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-1 font-bold text-accent hover:underline'
const panel = 'rounded-lg border border-[#53728e] px-5 py-5'

const nav: { label: string; icon: IconName; fresh?: boolean; items?: { label: string; mission?: string }[] }[] = [
  { label: 'Dashboard', icon: 'globe' },
  { label: 'Imóveis', icon: 'house', items: [{ label: 'Imóveis cadastrados' }, { label: 'Condomínios e Lançamentos' }] },
  { label: 'Clientes / Leads', icon: 'user', items: [{ label: 'Relatório de leads' }] },
  { label: 'Marketing e Seo', icon: 'trend', items: [{ label: 'SEO Personalizado' }, { label: 'Redes Sociais', mission: 'social' }] },
  { label: 'Contatos da Imobiliária', icon: 'pin', items: [{ label: 'Filiais e Contatos' }] },
  { label: 'Recursos Página Principal', icon: 'screen', fresh: true, items: [{ label: 'Imóveis em Destaque', mission: 'featured' }] },
  { label: 'Outros Recursos', icon: 'grid', fresh: true, items: [{ label: 'Listas Personalizadas' }] },
  { label: 'Menu / Páginas internas', icon: 'page' },
  { label: 'Landing Pages', icon: 'globe', fresh: true },
  { label: 'Configurações', icon: 'settings', fresh: true, items: [{ label: 'Regras do WhatsApp', mission: 'whatsapp' }] },
  { label: 'Usuários e Corretores', icon: 'users', items: [{ label: 'Corretores' }] },
]

function Sidebar({ open, close, navigate, page }: { open: boolean; close: () => void; navigate: (target: string) => void; page: string }) {
  const [search, setSearch] = useState('')
  const [groups, setGroups] = useState<string[]>([])
  const query = search.trim().toLocaleLowerCase('pt-BR')
  return (
    <aside id="site-menu" className={`${open ? 'flex' : 'hidden'} fixed z-30 h-dvh w-60 flex-col bg-sidebar text-white shadow-lg lg:sticky lg:top-0 lg:flex xl:w-[248px]`}>
      <div className="shrink-0 bg-navy">
        <div className="flex h-11 items-center justify-between px-5 text-[#e2ecf5]">
          <span>Painel de Controle - Site</span>
          <button type="button" onClick={close} className="-mr-3 grid size-11 place-items-center lg:hidden" aria-label="Fechar menu"><Icon name="close" /></button>
        </div>
        <div className="mx-6 mb-5 mt-1 w-fit select-none text-white" aria-label="Midas — CRM e site para imobiliária">
          <div aria-hidden="true" className="relative w-fit font-['Poppins',sans-serif] text-[60px] leading-[1.03] font-extrabold tracking-[-4.8px]">
            midas
            <svg viewBox="0 0 45 26" className="absolute -top-2 -right-3 w-[42px] rotate-[-8deg]" fill="currentColor"><path d="M1 6c7 4 12 5 16-1l5-5 5 5c4 6 9 5 17 1l-8 15c-10-4-18-4-28 0Z"/></svg>
          </div>
          <div aria-hidden="true" className="mt-0.5 text-[12px] font-medium tracking-[.005em]">CRM E SITE PARA IMOBILIÁRIA</div>
        </div>
        <label className="relative mx-5 mb-4 block">
          <span className="sr-only">Encontrar opção no menu</span>
          <Icon name="search" size={18} className="pointer-events-none absolute top-3.5 left-3 text-[#667583]" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} type="search" placeholder="Encontrar opção" className="h-11 w-full rounded-md border border-[#d1dce5] bg-white pr-2 pl-10 text-ink placeholder:text-[#586776]" />
        </label>
      </div>
      <nav aria-label="Menu administrativo" className="min-h-0 flex-1 overflow-y-auto border-t border-white/15 py-0.5">
        {nav.filter(({ label, items }) => !query || label.toLocaleLowerCase('pt-BR').includes(query) || items?.some((item) => item.label.toLocaleLowerCase('pt-BR').includes(query))).map(({ label, icon, fresh, items }) => {
          const expanded = groups.includes(label) || Boolean(query && items)
          const active = label === 'Dashboard' ? page === 'dashboard' : items?.some((item) => item.mission === page || (page === 'leads' && item.label === 'Relatório de leads'))
          return <div key={label}>
            <button type="button" aria-current={active && !items ? 'page' : undefined} aria-expanded={items ? expanded : undefined} onClick={() => items ? setGroups((prev) => prev.includes(label) ? prev.filter((group) => group !== label) : [...prev, label]) : (navigate(label), close())} className={`flex min-h-[49px] w-full items-center gap-2.5 px-4 py-2.5 text-left leading-5 hover:bg-[#21496c] focus-visible:-outline-offset-2 ${active ? 'border-l-[3px] border-amber-midas bg-navy pl-[13px]' : ''}`}>
              <Icon name="tag" size={12} className="shrink-0 text-[#b8cee0]" /><Icon name={icon} size={17} className="shrink-0 text-[#e2eef8]" />
              <span className="flex-1">{label}{fresh && <> <span className="inline-block rounded bg-amber-midas px-1 text-xs leading-4 font-bold text-[#26180a]">NOVO</span></>}</span>
              {items && <Icon name="chevron" size={15} className={expanded ? 'rotate-180' : ''} />}
            </button>
            {items && expanded && items.filter((item) => !query || label.toLocaleLowerCase('pt-BR').includes(query) || item.label.toLocaleLowerCase('pt-BR').includes(query)).map((item) => <button key={item.label} type="button" aria-current={item.mission === page ? 'page' : undefined} onClick={() => { navigate(item.mission ?? item.label); close() }} className="block min-h-11 w-full bg-[#102f4b] py-2 pl-13 pr-3 text-left text-[#f0f6fa] hover:bg-[#21496c] focus-visible:-outline-offset-2">{item.label}</button>)}
          </div>
        })}
      </nav>
      <button type="button" className="flex min-h-12 shrink-0 items-center justify-center gap-2 border-t border-amber-midas bg-navy font-semibold text-[#ffad50] hover:bg-[#143652] focus-visible:-outline-offset-2" onClick={() => { navigate('Visitar site'); close() }}><Icon name="globe" size={17} />Visitar site</button>
    </aside>
  )
}

function Intro({ open, dismiss }: { open: boolean; dismiss: (start: boolean) => void }) {
  const modal = useRef<HTMLDialogElement>(null)
  const start = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const dialog = modal.current
    if (open && dialog && !dialog.open) {
      dialog.showModal()
      start.current?.focus()
    } else if (!open && dialog?.open) {
      dialog.close()
    }
  }, [open])
  return (
    <dialog ref={modal} onCancel={(event) => { event.preventDefault(); dismiss(false) }} aria-labelledby="intro-title" aria-describedby="intro-description intro-note" className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(560px,calc(100%-2rem))] overflow-auto rounded-2xl bg-white px-6 pt-5 pb-7 text-center shadow-[0_18px_70px_#071a3752] backdrop:bg-[#0b172b]/60 sm:px-10 sm:pb-8">
      <button type="button" onClick={() => dismiss(false)} aria-label="Fechar apresentação" className="absolute top-3 right-3 grid size-11 place-items-center rounded-md text-muted hover:bg-canvas"><Icon name="close" /></button>
      <JourneyArt />
      <h2 id="intro-title" className="mt-2 text-[clamp(23px,4.6vw,32px)] leading-tight font-extrabold tracking-[-.025em] text-ink">Conheça a Jornada de Sucesso</h2>
      <p id="intro-description" className="mx-auto mt-3 max-w-[42ch] text-base leading-6 text-[#354556] sm:text-[17px]">Aproveite melhor os recursos do seu site e acompanhe sua evolução a cada missão concluída.</p>
      <p id="intro-note" className="mt-3 leading-6 text-muted">Avance no seu ritmo, com recomendações para cada etapa.</p>
      <div className="mt-6 grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        <button type="button" className={outline} onClick={() => dismiss(false)}>Deixar para depois</button>
        <button type="button" ref={start} className={primary} onClick={() => dismiss(true)}>Começar agora <Icon name="arrow" size={17} /></button>
      </div>
    </dialog>
  )
}

const statusLabels: Record<MissionStatus, string> = { done: 'Concluída', active: 'Em andamento', pending: 'Pendente', na: 'Não aplicável', skipped: 'Pulada' }
const statusClasses: Record<MissionStatus, string> = { done: 'bg-[#eaf4ec] text-success', active: 'bg-[#fff0da] text-accent', pending: 'bg-[#eef1f4] text-[#465565]', na: 'bg-[#eef1f4] text-[#465565]', skipped: 'bg-[#eef1f4] text-[#465565]' }
const missionTitles: Record<string, string> = { social: 'Configure as redes sociais', featured: 'Configure os imóveis em destaque', whatsapp: 'Configure as regras do WhatsApp' }

function MissionRow({ mission, status, recommend, open, skip }: { mission: Mission; status: MissionStatus; recommend: boolean; open: (id: string) => void; skip: (id: string, next: MissionStatus) => void }) {
  return <li className="flex min-h-12 flex-wrap items-center gap-x-2.5 gap-y-1 border-b border-[#e1e6eb] py-1.5 last:border-b-0">
    <span className={`grid size-5 shrink-0 place-items-center rounded-full border ${status === 'done' ? 'border-success bg-success text-white' : status === 'active' ? 'border-accent text-accent' : 'border-[#81909d] text-muted'}`} aria-hidden="true">
      {status === 'done' ? <Icon name="check" size={13} /> : status === 'active' ? <span className="size-2 rounded-full bg-amber-midas" /> : resolved(status) ? <span className="h-px w-2 bg-current" /> : null}
    </span>
    <div className="min-w-[125px] flex-1 font-medium text-ink">{mission.name}{recommend && mission.demo && <span className="ml-2 inline-block rounded bg-[#fff0da] px-1.5 text-xs font-bold text-accent">Prioridade</span>}</div>
    <span className={`whitespace-nowrap rounded px-2 py-1 text-xs font-semibold ${statusClasses[status]}`}>{statusLabels[status]}</span>
    {mission.demo && !resolved(status) && <button type="button" onClick={() => open(mission.id)} className={accentLink} aria-label={`Configurar ${mission.name}`}>Configurar</button>}
    {mission.optional && (status === 'pending' || status === 'skipped') && <button type="button" className={accentLink} onClick={() => skip(mission.id, status === 'skipped' ? 'pending' : 'skipped')} aria-label={`${status === 'skipped' ? 'Retomar' : 'Pular'} ${mission.name}`}>{status === 'skipped' ? 'Retomar' : 'Pular'}</button>}
  </li>
}

function Journey({ statuses, expanded, selected, setSelected, toggle, open, skip }: { statuses: Statuses; expanded: boolean; selected: number; setSelected: (index: number) => void; toggle: () => void; open: (id: string) => void; skip: (id: string, next: MissionStatus) => void }) {
  const progress = progressOf(statuses)
  const current = currentStage(statuses)
  const finished = current === -1
  const stage = stages[selected]
  const remaining = stage.missions.filter((mission) => !resolved(statuses[mission.id]))
  const recommended = remaining.find((mission) => mission.demo) ?? remaining[0]
  return (
    <section aria-labelledby="journey-title" className={`rounded-lg border bg-white ${expanded ? 'border-[#53728e]' : 'border-[#c6cfd7]'}`}>
      <div className="grid items-center gap-x-4 gap-y-4 px-4 py-4 sm:grid-cols-[minmax(0,1fr)_auto] xl:grid-cols-[minmax(224px,1.05fr)_minmax(135px,.92fr)_minmax(175px,.94fr)_auto] xl:gap-x-5 xl:px-5">
        <div className="flex min-w-0 items-center gap-3.5">
          <span className={`grid size-12 shrink-0 place-items-center rounded-lg ${finished ? 'bg-[#eaf4ec] text-success' : 'bg-[#fff1dd] text-accent'}`}><Icon name="trophy" size={28} /></span>
          <div><h2 id="journey-title" className="text-[21px] leading-tight font-extrabold tracking-[-.02em] text-ink">Jornada de Sucesso</h2><p className="mt-1 leading-[1.35] text-muted">{finished ? 'Parabéns! Você completou a jornada.' : 'Continue evoluindo seu site'}</p></div>
        </div>
        <div className="sm:row-start-2 xl:row-start-1 xl:col-start-2">
          <div className={`mb-1.5 font-bold ${finished ? 'text-success' : 'text-ink'}`}>{progress}% concluído</div>
          <div role="progressbar" aria-label="Progresso nas boas práticas da Jornada" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} className="h-2.5 overflow-hidden rounded-full bg-[#e7eaed]">
            <div style={{ width: `${progress}%` }} className={`h-full rounded-full ${finished ? 'bg-success' : 'bg-amber-midas'}`} />
          </div>
        </div>
        <div className="sm:row-start-2 sm:col-start-2 xl:row-start-1 xl:col-start-3 xl:border-l xl:border-[#dee4e9] xl:pl-4">
          {finished ? <div className="font-bold text-success">5 de 5 etapas concluídas</div> : <><p className="text-muted">{stages[current + 1] ? 'Próxima fase' : 'Última fase'}</p><p className="font-bold text-ink">{stages[current + 1]?.name ?? stages[current].name}</p><p className="mt-0.5 leading-tight text-muted">Etapa atual: {stages[current].name}</p></>}
        </div>
        <button id="journey-toggle" type="button" onClick={toggle} aria-expanded={expanded} aria-controls="journey-details" className={`${accentLink} justify-self-start whitespace-nowrap sm:row-start-1 sm:col-start-2 sm:justify-self-end xl:col-start-4`}>
          {expanded ? 'Recolher' : finished ? 'Revisar jornada' : 'Continuar jornada'} <Icon name="chevron" size={19} className={expanded ? 'rotate-180' : ''} />
        </button>
      </div>
      <div id="journey-details" hidden={!expanded} className="border-t border-[#dce3e9] px-4 pb-5 pt-4 sm:px-5">
        <div role="tablist" aria-label="Etapas da Jornada" className="relative grid grid-cols-1 gap-1 sm:grid-cols-5 sm:gap-0">
          <span aria-hidden="true" className="pointer-events-none absolute top-4 right-[10%] left-[10%] hidden h-0.5 bg-[#d0d8df] sm:block" />
          {stages.map((item, index) => {
            const done = item.missions.every((mission) => resolved(statuses[mission.id]))
            const active = current === index
            const state = done ? 'Concluída' : active ? 'Em andamento' : 'Pendente'
            return <button type="button" role="tab" aria-selected={selected === index} aria-label={`${item.name}, até ${item.limit}%, ${state}`} tabIndex={selected === index ? 0 : -1} aria-controls="stage-details" id={`stage-${index}`} key={item.name} onClick={() => setSelected(index)} onKeyDown={(event) => {
              let next: number
              if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % stages.length
              else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + stages.length - 1) % stages.length
              else if (event.key === 'Home') next = 0
              else if (event.key === 'End') next = stages.length - 1
              else return
              event.preventDefault()
              setSelected(next)
              document.getElementById(`stage-${next}`)?.focus()
            }} className={`relative z-0 flex min-h-11 items-center gap-2 rounded px-2 py-1 leading-tight hover:bg-[#f0f4f7] sm:flex-col sm:pt-[3px] ${selected === index ? 'bg-[#eff4f8] font-bold text-ink' : 'font-medium text-muted'}`}>
              <span className={`grid size-7 shrink-0 place-items-center rounded-full border-2 text-xs font-bold ${done ? 'border-success bg-success text-white' : active ? 'border-[#e97f06] bg-[#fff5e6] text-accent' : 'border-[#8b9aa8] bg-white text-muted'}`}>{done ? <Icon name="check" size={16} /> : index + 1}</span>
              <span className="grow text-left sm:grow-0 sm:text-center">{item.name}</span>
              <span className="text-xs font-medium text-muted">até {item.limit}%</span>
            </button>
          })}
        </div>
        <div id="stage-details" role="tabpanel" aria-labelledby={`stage-${selected}`} tabIndex={0} className="mt-5 grid items-start gap-5 md:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <div>
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3"><h3 className="text-xl font-bold text-ink">{stage.name}</h3><span className="text-muted">{stage.missions.filter((mission) => statuses[mission.id] === 'done').length} de {stage.missions.length} concluídas</span></div>
            <ul>{stage.missions.map((mission) => <MissionRow key={mission.id} mission={mission} status={statuses[mission.id] ?? 'pending'} recommend={recommended?.id === mission.id} open={open} skip={skip} />)}</ul>
          </div>
          <div className={`rounded-lg border p-4 sm:p-5 ${recommended ? 'border-[#f1d8b5] bg-[#fff6e9]' : 'border-[#cde1d2] bg-[#f1f8f2]'}`}>
            <div className={`flex items-center gap-2 font-bold ${recommended ? 'text-accent' : 'text-success'}`}><Icon name={recommended ? 'flag' : 'check'} size={18} />{recommended ? 'Próxima missão recomendada' : 'Etapa finalizada'}</div>
            <h4 className="mt-2 text-xl leading-tight font-bold text-ink">{recommended ? missionTitles[recommended.id] ?? recommended.name : 'Boas práticas em dia'}</h4>
            <p className="mt-2 leading-6 text-muted">{recommended ? recommended.benefit ?? 'Explore este recurso para aproveitar melhor as opções disponíveis no seu site.' : 'Você pode revisar a situação de cada missão nesta etapa.'}</p>
            {recommended?.demo ? <button type="button" className={`${primary} mt-4`} onClick={() => open(recommended.id)}>Configurar agora <Icon name="arrow" size={17} /></button> : recommended && <p className="mt-3 text-muted">Configuração fora do escopo deste protótipo.</p>}
          </div>
        </div>
        <p className="mt-5 flex items-start gap-2 border-t border-[#e1e6eb] pt-4 text-muted"><Icon name="info" size={17} className="mt-0.5 shrink-0" />O progresso representa a conclusão das boas práticas recomendadas, não a qualidade ou o desempenho do site.</p>
      </div>
    </section>
  )
}

const number = <strong className="text-[28px] leading-none text-[#101820]">0</strong>
function IndicatorHeading({ title, action }: { title: string; action: () => void }) {
  return <div className="mb-3 flex flex-wrap items-center gap-x-4">
    <h2 className="text-[22px] font-extrabold tracking-[-.015em] text-ink">{title}</h2>
    <span className="hidden h-px flex-1 bg-[#9ca8b3] sm:block" />
    <button type="button" onClick={action} className={accentLink}>Ver relatório completo</button>
  </div>
}

function LeadIndicators({ report }: { report: () => void }) {
  const now = new Date()
  const lastAccess = new Date(now.getTime() - 86400000)
  const accessLabel = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(lastAccess)
  const months = Array.from({ length: 6 }, (_, i) => {
    const month = new Date(now.getFullYear(), now.getMonth() - 6 + i, 1)
    return `${new Intl.DateTimeFormat('pt-BR', { month: 'short' }).format(month).replace('.', '')} '${String(month.getFullYear()).slice(-2)}`
  })
  return <section className="mt-5 sm:px-3">
    <IndicatorHeading title="Leads/Contatos" action={report} />
    <div className="grid gap-3 sm:grid-cols-2 min-[1700px]:grid-cols-[1fr_2fr_1fr]">
      <article className={`${panel} min-h-[165px]`}>
        <h3 className="text-xl font-bold text-[#101820]">Quantidade de Leads</h3>
        <div className="mt-4 flex items-center justify-between text-base font-bold">Este mês: {number}</div>
        <div className="mt-3.5 flex items-center justify-between border-t border-[#a0aab3] pt-3.5 text-base font-bold">Total desde {number}</div>
      </article>
      <article className={`${panel} flex min-h-[165px] flex-col justify-between min-[1700px]:col-start-1 min-[1700px]:row-start-2`}>
        <h3 className="max-w-[57ch] text-base leading-snug font-bold">Leads novos desde seu último acesso em: <span className="whitespace-nowrap">{accessLabel}</span></h3>
        <div className="mt-5 flex items-center justify-between">{number}<button type="button" onClick={report} className={accentLink}>Lista detalhada</button></div>
      </article>
      <article className={`${panel} flex min-h-[272px] flex-col min-[1700px]:col-start-2 min-[1700px]:row-span-2 min-[1700px]:row-start-1`}>
        <h3 className="text-xl font-bold text-[#101820]">Gráfico de leads</h3>
        <p className="mt-5 text-base font-bold">Últimos 6 meses:</p>
        <div role="img" aria-label="Gráfico de leads nos últimos seis meses: zero em todos os meses." className="mt-auto py-2 text-xs text-muted">
          <div className="grid h-24 grid-cols-[15px_1fr] items-stretch gap-2">
            <div className="flex flex-col justify-between leading-none">{[5, 4, 3, 2, 1, 0].map((value) => <span key={value}>{value}</span>)}</div>
            <div className="self-end border-b-[3px] border-amber-midas" />
          </div>
          <div className="ml-[23px] grid grid-cols-6 capitalize">{months.map((month) => <span key={month} className="border-l border-[#d2d9df] pt-1 pl-0.5">{month}</span>)}</div>
        </div>
      </article>
      <article className={`${panel} flex min-h-[272px] flex-col justify-between min-[1700px]:col-start-3 min-[1700px]:row-span-2 min-[1700px]:row-start-1`}>
        <h3 className="text-xl font-bold text-[#101820]">Formulário de Origem</h3><p>Não há dados para serem exibidos!</p>
      </article>
    </div>
  </section>
}

const properties = [{ title: 'Imóveis', count: 12 }, { title: 'Empreendimentos', count: 3 }, { title: 'Condomínios', count: 3 }]
function PropertyIndicators({ report }: { report: () => void }) {
  return <section className="mt-5 sm:px-3">
    <IndicatorHeading title="Imóveis" action={report} />
    <div className="grid gap-3 sm:grid-cols-3">{properties.map(({ title, count }) => <article key={title} className={panel}>
      <h3 className="text-xl font-bold text-[#101820]">{title}</h3>
      <div className="mt-3 flex items-center justify-between gap-2"><span className="flex items-center gap-2 font-semibold"><span className="size-2.5 rounded-full bg-success" />Publicados</span><strong className="text-xl">{count}</strong></div>
      <div className="mt-2 flex items-center justify-between gap-2"><span className="flex items-center gap-2 font-semibold"><span className="size-2.5 rounded-full bg-[#b73535]" />Despublicados</span><strong className="text-xl">0</strong></div>
    </article>)}</div>
  </section>
}

function MissionScreen({ mission, back, save }: { mission: Mission; back: () => void; save: () => void }) {
  const fields = {
    social: { label: 'Perfil no Instagram', type: 'url', initial: 'https://www.instagram.com/imobiliaria.exemplo/' },
    featured: { label: 'Imóvel para destacar', type: 'select', initial: 'apartment' },
    whatsapp: { label: 'Número de atendimento', type: 'tel', initial: '(11) 90000-0000' },
  }[mission.id as 'social' | 'featured' | 'whatsapp']
  const [value, setValue] = useState(fields.initial)
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); save() }
  return <div className="max-w-[720px]">
    <button type="button" onClick={back} className={`${accentLink} mb-3`}><Icon name="left" size={18} />Voltar à Jornada</button>
    <form onSubmit={submit} className="rounded-lg border border-[#c6cfd7] bg-white p-5 sm:p-7">
      <div className="mb-3 flex items-center gap-2 font-bold text-accent"><Icon name="lab" size={18} />Missão simulada</div>
      <h2 className="text-xl font-bold text-ink">{missionTitles[mission.id]}</h2>
      <p className="mt-2 leading-6 text-muted">{mission.benefit}</p>
      <div className="mt-5 max-w-md">
        <label htmlFor="mission-value" className="mb-1.5 block font-semibold text-ink">{fields.label}</label>
        {fields.type === 'select'
          ? <select id="mission-value" value={value} onChange={(event) => setValue(event.target.value)} className="min-h-11 w-full rounded-md border border-[#a6b1bb] bg-white px-3 text-ink"><option value="apartment">Apartamento · Centro</option><option value="house">Casa · Jardim das Flores</option><option value="studio">Studio · Vila Nova</option></select>
          : <input id="mission-value" type={fields.type} required value={value} onChange={(event) => setValue(event.target.value)} className="min-h-11 w-full rounded-md border border-[#a6b1bb] px-3 text-ink" />}
        <p className="mt-2 text-muted">Dados de exemplo. Nenhuma alteração será enviada ao site.</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-3"><button type="submit" className={primary}>Salvar simulação <Icon name="check" size={17} /></button><button type="button" onClick={back} className={outline}>Cancelar</button></div>
    </form>
  </div>
}

const introKey = 'midas-jornada-apresentacao-v1'
function alreadySeen() {
  try { return localStorage.getItem(introKey) === 'yes' } catch { return false }
}

function IconButton({ label, icon, action }: { label: string; icon: IconName; action: () => void }) {
  return <button type="button" aria-label={label} title={label} onClick={action} className="grid size-11 place-items-center rounded-md text-ink hover:bg-[#edf2f6]"><Icon name={icon} size={19} /></button>
}

function DemoControls({ demo, change }: { demo: Demo; change: (next: Demo) => void }) {
  return <aside aria-label="Controles exclusivos do protótipo" className="flex max-w-full flex-wrap items-center gap-x-2 rounded-md border border-dashed border-[#a8b6c3] bg-[#f7f9fb] pl-2.5">
    <label htmlFor="demo" className="flex items-center gap-1.5 font-semibold text-muted"><Icon name="lab" size={16} />Protótipo</label>
    <select id="demo" value={demo} onChange={(event) => change(event.target.value as Demo)} className="min-h-11 max-w-full rounded-md bg-transparent px-1 font-medium text-ink" aria-label="Cenário do protótipo">{demoOptions.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}</select>
    <IconButton label="Reiniciar demonstração" icon="refresh" action={() => change('first')} />
  </aside>
}

export default function App() {
  const [demo, setDemo] = useState<Demo>(() => alreadySeen() ? 'running' : 'first')
  const [intro, setIntro] = useState(() => !alreadySeen())
  const [statuses, setStatuses] = useState<Statuses>(() => fixture('running'))
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState(1)
  const [page, setPage] = useState('dashboard')
  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState<{ text: string; success?: boolean } | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const pendingFocus = useRef<'heading' | 'journey' | null>(null)
  const mission = missions.find((item) => item.id === page && item.demo)
  const goTo = (target: string, focus: 'heading' | 'journey' = 'heading') => {
    if (page !== target) pendingFocus.current = focus
    setPage(target)
  }

  useEffect(() => {
    if (!pendingFocus.current) return
    if (pendingFocus.current === 'journey') document.getElementById('journey-toggle')?.focus({ preventScroll: true })
    else heading.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
    pendingFocus.current = null
  }, [page])

  function dismiss(start: boolean) {
    try { localStorage.setItem(introKey, 'yes') } catch { /* O estado em memória continua disponível. */ }
    setIntro(false)
    setExpanded(start)
    requestAnimationFrame(() => document.getElementById('journey-toggle')?.focus({ preventScroll: true }))
  }

  function chooseDemo(next: Demo) {
    const nextStatuses = fixture(next)
    setDemo(next)
    setStatuses(nextStatuses)
    setSelected(Math.max(0, currentStage(nextStatuses)))
    setExpanded(false)
    setIntro(next === 'first')
    if (next === 'first') {
      try { localStorage.removeItem(introKey) } catch { /* Apenas apresentação local. */ }
    }
    setNotice(null)
    goTo('dashboard')
  }

  function note(text: string) { setNotice({ text }) }

  function openMission(id: string) {
    setSelected(stages.findIndex((stage) => stage.missions.some((item) => item.id === id)))
    setNotice(null)
    goTo(id)
  }

  function navigate(target: string) {
    setNotice(null)
    if (target === 'Dashboard') goTo('dashboard')
    else if (target === 'Relatório de leads') goTo('leads')
    else if (target === 'Imóveis cadastrados') goTo('properties')
    else if (missions.some((item) => item.id === target && item.demo)) openMission(target)
    else note(`${target}: esta opção não está disponível no protótipo.`)
  }

  function backToJourney() {
    setExpanded(true)
    goTo('dashboard', 'journey')
  }

  function complete(item: Mission) {
    const next: Statuses = { ...statuses, [item.id]: 'done' }
    const stage = stages[selected]
    const completedStage = stage.missions.every((entry) => resolved(next[entry.id]))
    setStatuses(next)
    setNotice({ success: true, text: `${item.name}: missão concluída. Progresso: ${progressOf(next)}%.${completedStage ? ` Etapa ${stage.name} finalizada.` : ''}` })
    if (completedStage && currentStage(next) !== -1) setSelected(currentStage(next))
    backToJourney()
  }

  const showReport = (report: string) => { setNotice(null); goTo(report) }
  const title = mission?.name ?? (page === 'leads' ? 'Relatório de leads' : page === 'properties' ? 'Relatório de imóveis' : 'Dashboard')
  let content: ReactNode
  if (mission) {
    content = <MissionScreen key={mission.id} mission={mission} back={backToJourney} save={() => complete(mission)} />
  } else if (page !== 'dashboard') {
    content = <><button type="button" className={accentLink} onClick={() => goTo('dashboard')}><Icon name="left" size={18} />Voltar à Dashboard</button>
      {page === 'leads' ? <article className={`${panel} mt-3 bg-white`}><h2 className="text-xl font-bold text-ink">Lista detalhada</h2><p className="mt-3 text-muted">Nenhum lead no período. Os dados deste painel são fictícios.</p></article> : <PropertyIndicators report={() => note('Os totais acima representam o relatório simulado de imóveis.')} />}</>
  } else {
    content = <>
      <Journey statuses={statuses} expanded={expanded} selected={selected} setSelected={setSelected} toggle={() => setExpanded(!expanded)} open={openMission} skip={(id, next) => {
        const updated = { ...statuses, [id]: next }
        setStatuses(updated)
        note(`Links Rápidos: missão ${next === 'skipped' ? 'pulada' : 'retomada'}. Progresso: ${progressOf(updated)}%.`)
      }} />
      <LeadIndicators report={() => showReport('leads')} />
      <PropertyIndicators report={() => showReport('properties')} />
    </>
  }

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[248px_minmax(0,1fr)]">
      {menuOpen && <button onClick={() => setMenuOpen(false)} type="button" aria-label="Fechar menu administrativo" className="fixed inset-0 z-20 bg-navy/45 lg:hidden" />}
      <Sidebar open={menuOpen} close={() => setMenuOpen(false)} navigate={navigate} page={page} />
      <div className="min-w-0">
        <header className="flex min-h-[54px] items-center justify-between gap-2 border-b border-[#d9dfe5] bg-white px-3 shadow-[0_2px_4px_#0c2c4510] sm:px-5">
          <button type="button" className="grid size-11 shrink-0 place-items-center rounded-md text-ink hover:bg-canvas lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="site-menu" aria-label="Abrir menu administrativo"><Icon name="menu" /></button>
          <div className="flex min-w-0 items-center gap-1.5 text-ink sm:gap-2">
            <span className="rounded bg-[#e6f2e9] px-1.5 py-0.5 text-xs font-bold text-success">Site</span><span className="truncate font-medium">999930 — INFOIDEIAS<span className="hidden sm:inline">: Suzane</span></span>
          </div>
          <div className="flex shrink-0 items-center">
            <IconButton label="Notificações" icon="bell" action={() => note('Você não tem novas notificações.')} />
            <div className="hidden sm:block"><IconButton label="Configurações do painel" icon="settings" action={() => note('As configurações do painel não estão disponíveis no protótipo.')} /></div>
            <button type="button" onClick={() => note('Suzane — perfil demonstrativo.')} className="ml-1 flex min-h-11 items-center gap-1.5 rounded-md px-1 text-ink hover:bg-canvas sm:ml-2 sm:px-2" aria-label="Perfil de Suzane"><span className="grid size-8 place-items-center rounded-full border border-[#e9b580] text-accent"><Icon name="user" size={16} /></span><span className="hidden sm:inline">Suzane</span><Icon name="chevron" size={14} /></button>
          </div>
        </header>
        <main className="px-4 pt-6 pb-12 sm:px-6 sm:pt-8 xl:px-7">
          <div className="mb-3 text-sm font-medium text-muted">{page === 'dashboard' ? 'Página Inicial' : 'Página Inicial / Dashboard'}</div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 sm:gap-2">
              <h1 ref={heading} tabIndex={-1} className="mr-1 text-[30px] leading-tight font-extrabold tracking-[-.025em] text-ink sm:mr-2">{title}</h1>
              {page === 'dashboard' && <><IconButton label="Ajuda da Dashboard" icon="help" action={() => note('Selecione Continuar jornada para explorar as etapas e missões recomendadas.')} /><IconButton label="Informações do painel" icon="copy" action={() => note('Dashboard demonstrativa · Site 999930 — INFOIDEIAS.')} /></>}
            </div>
            {page === 'dashboard' && <DemoControls demo={demo} change={chooseDemo} />}
          </div>
          <div role="status" aria-live="polite">
            {notice && <div className={`mb-3 flex items-center gap-2 rounded-md border px-3 ${notice.success ? 'border-[#b7d5bd] bg-[#eaf4ec] text-success' : 'border-[#cad7e1] bg-[#eaf1f6] text-ink'}`}>
              <Icon name={notice.success ? 'check' : 'info'} size={18} className="shrink-0" /><span className="flex-1 py-2 font-medium">{notice.text}</span><IconButton label="Dispensar mensagem" icon="close" action={() => setNotice(null)} />
            </div>}
          </div>
          {content}
        </main>
      </div>
      <button type="button" aria-label="WhatsApp" title="WhatsApp" onClick={() => { note('WhatsApp: atendimento externo desativado no protótipo.'); window.scrollTo(0, 0) }} className="fixed right-6 bottom-6 z-10 grid size-14 place-items-center rounded-full bg-[#239e18] text-white shadow-[0_4px_12px_#0a231a39] hover:bg-[#198013]"><Icon name="whatsapp" size={26} /></button>
      <Intro open={intro} dismiss={dismiss} />
    </div>
  )
}
