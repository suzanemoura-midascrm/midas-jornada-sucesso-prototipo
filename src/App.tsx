import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, FormEvent, ReactNode } from 'react'
import { Icon, JourneyArt } from './Icons'
import type { IconName } from './Icons'
import { currentStage, demoOptions, fixture, guidance, missions, progressOf, resolved, stages } from './journey-data'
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

type MissionActions = { open: (id: string) => void; skip: (id: string, next: MissionStatus) => void }
type StageAward = { index: number; progress: number }

function missionAction(mission: Mission, status: MissionStatus, { open, skip }: MissionActions) {
  if (mission.demo && !resolved(status)) return { label: 'Configurar', run: () => open(mission.id) }
  if (mission.optional && (status === 'pending' || status === 'skipped')) {
    return { label: status === 'skipped' ? 'Retomar' : 'Pular', run: () => skip(mission.id, status === 'skipped' ? 'pending' : 'skipped') }
  }
}

function MissionRow({ mission, status, recommended, chosen, select }: { mission: Mission; status: MissionStatus; recommended: boolean; chosen: boolean; select: () => void }) {
  return <li className="border-b border-[#e1e6eb] last:border-b-0">
    <button type="button" onClick={select} aria-pressed={chosen} aria-controls="mission-guide" className={`grid min-h-[62px] w-full grid-cols-[minmax(0,1fr)_6.75rem_1rem] items-center gap-1.5 px-2.5 py-2 text-left text-ink focus-visible:-outline-offset-2 @max-[255px]/missions:grid-cols-[minmax(0,1fr)_1rem] sm:gap-2 sm:px-3 ${chosen ? 'bg-[#fff5e6] hover:bg-[#fff0da]' : 'bg-white hover:bg-[#f4f7f9]'}`}>
      <span className="flex min-w-0 items-center gap-2">
        <span className={`grid size-4 shrink-0 place-items-center rounded-full border ${status === 'done' ? 'border-success bg-success text-white' : status === 'active' ? 'border-[#b75609] text-[#b75609]' : 'border-[#81909d] text-[#667583]'}`} aria-hidden="true">
          {status === 'done' && <Icon name="check" size={11} />}
          {status === 'active' && <span className="size-1.5 rounded-full bg-current" />}
          {(status === 'skipped' || status === 'na') && <span className={`h-px w-2 rounded-full bg-current ${status === 'na' ? '-rotate-45' : ''}`} />}
        </span>
        <span className={`min-w-0 wrap-break-word leading-tight ${chosen ? 'font-bold' : 'font-medium'}`}>
          {mission.name}
          {chosen && recommended && mission.demo && <span className="mt-1 block text-xs font-semibold text-accent">Prioridade</span>}
        </span>
      </span>
      <span className={`justify-self-end whitespace-nowrap rounded-full px-2 py-1 text-xs font-semibold @max-[255px]/missions:col-start-1 @max-[255px]/missions:row-start-2 @max-[255px]/missions:ml-6 @max-[255px]/missions:justify-self-start ${statusClasses[status]}`}>{statusLabels[status]}</span>
      <Icon name="right" size={15} className={`@max-[255px]/missions:col-start-2 @max-[255px]/missions:row-span-2 @max-[255px]/missions:row-start-1 ${chosen ? 'text-accent' : 'text-muted'}`} />
    </button>
  </li>
}

const guideTones = {
  success: { panel: 'border-[#c4dfcb] bg-[#f1f8f2]', divider: 'border-[#c4dfcb]', label: 'text-success' },
  progress: { panel: 'border-[#eadbc7] bg-[#fffbf5]', divider: 'border-[#eadbc7]', label: 'text-accent' },
  neutral: { panel: 'border-[#e1e6eb] bg-[#f7f9fb]', divider: 'border-[#e1e6eb]', label: 'text-muted' },
}

function MissionGuide({ mission, status, recommended, actions }: { mission?: Mission; status: MissionStatus; recommended: boolean; actions: MissionActions }) {
  const action = mission && missionAction(mission, status, actions)
  const details = mission && guidance[mission.id]
  const tone = !mission || status === 'done' ? 'success' : recommended || status === 'active' ? 'progress' : 'neutral'
  const colors = guideTones[tone]
  return <aside id="mission-guide" aria-labelledby="mission-guide-title" className={`min-w-0 rounded-xl border p-4 sm:p-5 ${colors.panel}`}>
    <div aria-live="polite">
      <p className={`flex items-center gap-2 font-bold ${colors.label}`}><Icon name={!mission ? 'check' : tone === 'progress' ? 'flag' : 'info'} size={17} />{mission ? recommended ? 'Próxima missão recomendada' : 'Orientação da missão' : 'Etapa finalizada'}</p>
      <h4 id="mission-guide-title" className={`mt-2 text-xl leading-tight font-bold ${mission ? 'text-ink' : 'text-navy'}`}>{mission?.name ?? 'Boas práticas em dia'}</h4>
      <p className="mt-2 leading-6 text-muted">{mission ? mission.benefit ?? details?.benefit : 'Selecione uma missão para rever as orientações desta etapa.'}</p>
      {mission && status === 'done' && <p className="mt-3 flex items-center gap-2 font-bold text-success"><Icon name="check" size={17} />Missão concluída</p>}
    </div>
    {details && <div className={`mt-4 border-t pt-3 ${colors.divider}`}>
      <p className="font-bold text-ink">O que fazer</p>
      <ul className="mt-1.5 list-disc space-y-1 pl-5 leading-5 text-muted">{details.steps.map((step) => <li key={step}>{step}</li>)}</ul>
    </div>}
    {action ? <button type="button" className={`${mission?.demo && tone === 'progress' ? primary : outline} mt-4`} onClick={action.run}>{mission?.demo ? 'Configurar agora' : action.label + ' missão'} <Icon name="arrow" size={17} /></button> : mission && !resolved(status) && <p className="mt-4 flex items-start gap-2 text-muted"><Icon name="info" size={16} className="mt-0.5 shrink-0" />A configuração desta missão não está disponível no protótipo.</p>}
  </aside>
}

function StageCelebration({ award, next, continueTo }: { award: StageAward; next: number; continueTo: () => void }) {
  return <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-[#c4dfcb] bg-[#f1f8f2] p-4">
    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#daeddf] text-success motion-safe:animate-[journey-award_420ms_ease-out_both]"><Icon name="medal" size={23} /></span>
    <div role="status" className="min-w-0 flex-1 basis-48">
      <p className="text-base font-extrabold text-success">{stages[award.index].name} concluída!</p>
      <p className="mt-0.5 text-muted">Você chegou a {award.progress}% da Jornada.{next >= 0 && <> Próxima etapa: <strong className="text-ink">{stages[next].name}</strong>.</>}</p>
    </div>
    {next >= 0 && <button type="button" className={outline} onClick={continueTo}>Ver próxima etapa <Icon name="arrow" size={17} /></button>}
  </div>
}

function Journey({ statuses, expanded, selected, setSelected, toggle, award, dismissAward, fromProgress, open, skip, onControlFocus }: MissionActions & { statuses: Statuses; expanded: boolean; selected: number; setSelected: (index: number) => void; toggle: () => void; award: StageAward | null; dismissAward: () => void; fromProgress: number | null; onControlFocus: (target: HTMLElement) => void }) {
  const progress = progressOf(statuses)
  const current = currentStage(statuses)
  const finished = current === -1
  const stage = stages[selected]
  const [selection, setSelection] = useState<{ stage: number; mission: Mission; stageFinished: boolean } | null>(null)
  const remaining = stage.missions.filter((mission) => !resolved(statuses[mission.id]))
  const stageFinished = remaining.length === 0
  if (selection && (selection.stage !== selected || selection.stageFinished !== stageFinished)) setSelection(null)
  const recommended = remaining.find((mission) => mission.demo) ?? remaining[0]
  const focusedMission = selection?.mission ?? recommended
  const actions = { open, skip }
  function selectStage(index: number) {
    setSelection(null)
    setSelected(index)
  }
  return (
    <section aria-labelledby="journey-title" onFocus={(event) => onControlFocus(event.target)} className="@container rounded-lg border border-[#c6cfd7] bg-white">
      <div className="relative grid grid-cols-[minmax(0,1fr)_2.75rem] items-center gap-x-3 gap-y-3 px-4 py-4 @min-[525px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_2.75rem] @min-[765px]:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1fr)_2.75rem] @min-[765px]:gap-x-5 @min-[765px]:px-5">
        <div className="col-start-1 row-start-1 flex min-w-0 items-center gap-3.5 @min-[525px]:col-span-2 @min-[765px]:col-span-1">
          <span className={`grid size-12 shrink-0 place-items-center rounded-lg ${finished ? 'bg-[#eaf4ec] text-success' : 'bg-[#fff1dd] text-accent'}`}><Icon name="trophy" size={28} /></span>
          <div><h2 id="journey-title" className="text-[21px] leading-tight font-extrabold tracking-[-.02em] text-ink">Jornada de Sucesso</h2><p className="mt-1 leading-[1.35] text-muted">{finished ? 'Parabéns! Você completou a jornada.' : 'Continue evoluindo seu site'}</p></div>
        </div>
        <div className="col-span-2 row-start-2 @min-[525px]:col-span-1 @min-[765px]:col-start-2 @min-[765px]:row-start-1">
          <div className={`mb-1.5 font-bold ${finished ? 'text-success' : 'text-ink'}`}>{progress}% concluído</div>
          <div role="progressbar" aria-label="Progresso nas boas práticas da Jornada" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} className="h-2.5 overflow-hidden rounded-full bg-[#e7eaed]">
            <div style={{ width: `${progress}%`, '--progress-from': `${fromProgress ?? progress}%` } as CSSProperties} className={`h-full rounded-full motion-safe:transition-[width,background-color] motion-safe:duration-500 motion-safe:starting:!w-[var(--progress-from)] ${finished ? 'bg-success' : 'bg-amber-midas'}`} />
          </div>
        </div>
        <div className="col-span-2 @min-[525px]:col-span-1 @min-[525px]:col-start-2 @min-[525px]:row-start-2 @min-[765px]:col-start-3 @min-[765px]:row-start-1 @min-[765px]:border-l @min-[765px]:border-[#dee4e9] @min-[765px]:pl-4">
          {finished ? <div className="font-bold text-success">5 de 5 etapas concluídas</div> : <><p className="text-muted">{stages[current + 1] ? 'Próxima fase' : 'Última fase'}</p><p className="font-bold text-ink">{stages[current + 1]?.name ?? stages[current].name}</p><p className="mt-0.5 leading-tight text-muted">Etapa atual: {stages[current].name}</p></>}
        </div>
        <span aria-hidden="true" className="grid size-11 place-items-center rounded-md text-accent col-start-2 row-start-1 @min-[525px]:col-start-3 @min-[765px]:col-start-4">
          <Icon name="chevron" size={21} className={`motion-safe:transition-transform motion-safe:duration-300 ${expanded ? 'rotate-180' : ''}`} />
        </span>
        <button id="journey-toggle" type="button" onClick={toggle} aria-labelledby="journey-title" aria-expanded={expanded} aria-controls="journey-details" className="absolute inset-0 z-10 rounded-lg text-accent hover:bg-[#a64300]/4 focus-visible:-outline-offset-2" />
      </div>
      <div id="journey-details" inert={!expanded} aria-hidden={!expanded} className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 motion-safe:ease-in-out ${expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="min-h-0 overflow-hidden">
        <div className="border-t border-[#dce3e9] px-4 pt-4 pb-5 sm:px-5">
        <div role="tablist" aria-label="Etapas da Jornada" className="relative grid grid-cols-1 @min-[525px]:grid-cols-5">
          <span aria-hidden="true" className="pointer-events-none absolute top-6 bottom-6 left-[23px] w-0.5 bg-[#c7d1da] @min-[525px]:top-5 @min-[525px]:right-[10%] @min-[525px]:bottom-auto @min-[525px]:left-[10%] @min-[525px]:h-0.5 @min-[525px]:w-auto" />
          {stages.map((item, index) => {
            const done = item.missions.every((mission) => resolved(statuses[mission.id]))
            const active = current === index
            const state = done ? 'Concluída' : active ? 'Em andamento' : 'Pendente'
            return <button type="button" role="tab" aria-selected={selected === index} aria-current={active ? 'step' : undefined} aria-label={`${item.name}, até ${item.limit}%, ${state}`} tabIndex={selected === index ? 0 : -1} aria-controls="stage-details" id={`stage-${index}`} key={item.name} onClick={() => selectStage(index)} onKeyDown={(event) => {
              let next: number
              if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % stages.length
              else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + stages.length - 1) % stages.length
              else if (event.key === 'Home') next = 0
              else if (event.key === 'End') next = stages.length - 1
              else return
              event.preventDefault()
              selectStage(next)
              document.getElementById(`stage-${next}`)?.focus()
            }} className="relative flex min-h-12 items-center gap-2.5 rounded px-2 py-1 leading-tight text-navy focus-visible:-outline-offset-2 @min-[525px]:flex-col">
              <span className={`grid size-8 shrink-0 place-items-center rounded-full border-2 text-sm font-bold ${done ? 'border-success bg-success text-white' : active ? 'border-amber-midas bg-amber-midas text-[#291908] shadow-[0_0_8px_4px_#ff951840]' : 'border-[#8b9aa8] bg-white text-muted'}`}>{done ? <Icon name="check" size={16} /> : index + 1}</span>
              <span className="grid min-w-0 grow text-left @min-[525px]:grow-0 @min-[525px]:text-center">
                <span aria-hidden="true" className="invisible col-start-1 row-start-1 font-semibold">{item.name}</span>
                <span className={`col-start-1 row-start-1 ${selected === index ? 'font-semibold' : 'font-normal'}`}>{item.name}</span>
              </span>
              <span className="shrink-0 text-xs font-medium text-muted">até {item.limit}%</span>
            </button>
          })}
        </div>
        {award && <StageCelebration key={award.index} award={award} next={current} continueTo={() => {
          selectStage(current)
          dismissAward()
          document.getElementById(`stage-${current}`)?.focus()
        }} />}
        <div id="stage-details" role="tabpanel" aria-labelledby={`stage-${selected}`} tabIndex={0} className="mt-5 rounded focus-visible:outline-2 focus-visible:outline-ink">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3"><h3 className="text-xl font-bold text-ink">{stage.name}</h3><span className="text-muted">{stage.missions.filter((mission) => statuses[mission.id] === 'done').length} de {stage.missions.length} concluídas</span></div>
          <div className="grid items-start gap-3 @min-[735px]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <ul className="@container/missions min-w-0 overflow-hidden rounded-lg border border-[#e1e6eb]">{stage.missions.map((mission) => <MissionRow key={mission.id} mission={mission} status={statuses[mission.id] ?? 'pending'} recommended={recommended?.id === mission.id} chosen={focusedMission?.id === mission.id} select={() => setSelection({ stage: selected, mission, stageFinished })} />)}</ul>
            <MissionGuide mission={focusedMission} status={(focusedMission && statuses[focusedMission.id]) ?? 'pending'} recommended={Boolean(recommended && focusedMission?.id === recommended.id)} actions={actions} />
          </div>
        </div>
        <p className="mt-5 flex items-start gap-2 border-t border-[#e1e6eb] pt-4 text-muted"><Icon name="info" size={17} className="mt-0.5 shrink-0" />O progresso representa a conclusão das boas práticas recomendadas, não a qualidade ou o desempenho do site.</p>
        </div>
        </div>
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

const simulations = [
  { id: 'mission', label: 'Simular conclusão de missão' },
  { id: 'stage', label: 'Simular conclusão de etapa' },
  { id: 'journey', label: 'Simular conclusão da Jornada' },
] as const
type Simulation = typeof simulations[number]['id']

function DemoControls({ demo, change, simulate, progress }: { demo: Demo; change: (next: Demo) => void; simulate: (scope: Simulation) => void; progress: number }) {
  const showingLiveProgress = progress !== progressOf(fixture(demo))
  return <aside aria-label="Controles exclusivos do protótipo" className="flex max-w-full flex-wrap items-center gap-x-2 rounded-md border border-dashed border-[#a8b6c3] bg-[#f7f9fb] pl-2.5">
    <label htmlFor="demo" className="flex items-center gap-1.5 font-semibold text-muted"><Icon name="lab" size={16} />Protótipo</label>
    <select id="demo" value={showingLiveProgress ? 'live-progress' : demo} onChange={(event) => {
      const value = event.target.value
      const simulation = simulations.find(({ id }) => id === value)
      const scenario = demoOptions.find(({ id }) => id === value)
      if (simulation) simulate(simulation.id)
      else if (scenario) change(scenario.id)
    }} className="min-h-11 min-w-0 max-w-full rounded-md bg-transparent px-1 font-medium text-ink" aria-label="Cenário do protótipo">
      {showingLiveProgress && <option value="live-progress" disabled>Progresso atual · {progress}%</option>}
      <optgroup label="Cenários iniciais">{demoOptions.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}</optgroup>
      <optgroup label="Simular conquistas" disabled={progress === 100}>{simulations.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}</optgroup>
    </select>
    <IconButton label="Reiniciar demonstração" icon="refresh" action={() => change('first')} />
  </aside>
}

const confettiColors = ['#ff9518', '#236c34', '#163b5b', '#f0be68']
function JourneyCelebration({ open, dismiss, returnToDashboard }: { open: boolean; dismiss: () => void; returnToDashboard: () => void }) {
  const modal = useRef<HTMLDialogElement>(null)
  const back = useRef<HTMLButtonElement>(null)
  const restoreDashboardTop = useRef(false)
  useEffect(() => {
    const dialog = modal.current
    if (open && dialog && !dialog.open) {
      dialog.showModal()
      back.current?.focus()
    } else if (!open && dialog?.open) {
      dialog.close()
      document.getElementById('journey-toggle')?.focus({ preventScroll: true })
      if (restoreDashboardTop.current) {
        window.scrollTo(0, 0)
        restoreDashboardTop.current = false
      }
    }
  }, [open])
  return <dialog ref={modal} onCancel={(event) => { event.preventDefault(); dismiss() }} aria-labelledby="celebration-title" aria-describedby="celebration-description" className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(480px,calc(100%-2rem))] overflow-auto rounded-2xl border border-[#c4dfcb] bg-white p-0 text-center text-ink shadow-[0_18px_70px_#071a3752] backdrop:bg-[#0b172b]/60">
    <div className="relative isolate overflow-hidden rounded-2xl bg-linear-to-b from-[#eaf4ec] to-white to-65% px-5 pt-7 pb-7 sm:px-9">
      {open && <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden motion-reduce:hidden">
        {Array.from({ length: 28 }, (_, i) => <span key={i} className="absolute top-0 h-2.5 w-1.5 rounded-sm motion-safe:animate-[journey-confetti_950ms_ease-out_both]" style={{
          left: `${5 + (i * 29) % 90}%`, backgroundColor: confettiColors[i % confettiColors.length],
          animationDelay: `${(i % 7) * 24}ms`, '--drift': `${((i * 19) % 95) - 47}px`, '--fall': `${90 + (i * 23) % 160}px`, '--spin': `${135 + i * 39}deg`,
        } as CSSProperties} />)}
      </div>}
      <button type="button" onClick={dismiss} aria-label="Fechar celebração" className="absolute top-2 right-2 grid size-11 place-items-center rounded-md text-muted hover:bg-canvas"><Icon name="close" /></button>
      <div className="mx-auto mb-3 grid size-20 place-items-center rounded-full border border-[#b7d5bd] bg-[#daeddf] text-success"><Icon name="trophy" size={42} /></div>
      <p className="text-5xl leading-none font-extrabold tracking-tight text-success">100%</p>
      <h2 id="celebration-title" className="mt-3 text-2xl font-extrabold text-navy">Jornada de Sucesso concluída!</h2>
      <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#eaf4ec] px-3 py-1 font-bold text-success"><Icon name="check" size={17} />5 de 5 etapas concluídas</p>
      <p id="celebration-description" className="mx-auto mt-4 max-w-[38ch] leading-6 text-muted">Parabéns! Você concluiu as boas práticas recomendadas para aproveitar melhor os recursos do seu site.</p>
      <button type="button" ref={back} onClick={() => {
        restoreDashboardTop.current = true
        returnToDashboard()
      }} className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-success px-5 font-bold text-white hover:bg-[#195527] focus-visible:outline-success">Voltar à Dashboard <Icon name="arrow" size={17} /></button>
    </div>
  </dialog>
}

function earnedStages(statuses: Statuses) {
  return new Set(stages.flatMap((stage, index) => stage.missions.every((mission) => resolved(statuses[mission.id])) ? [index] : []))
}

export default function App() {
  const [demo, setDemo] = useState<Demo>(() => alreadySeen() ? 'running' : 'first')
  const [intro, setIntro] = useState(() => demo === 'first')
  const [statuses, setStatuses] = useState<Statuses>(() => fixture(demo))
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState(() => Math.max(0, currentStage(statuses)))
  const [page, setPage] = useState('dashboard')
  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState<{ text: string } | null>(null)
  const [toast, setToast] = useState<Mission | null>(null)
  const [award, setAward] = useState<StageAward | null>(null)
  const [celebrating, setCelebrating] = useState(false)
  const [fromProgress, setFromProgress] = useState<number | null>(null)
  const stageAwards = useRef(earnedStages(statuses))
  const journeyAwarded = useRef(progressOf(statuses) === 100)
  const heading = useRef<HTMLHeadingElement>(null)
  const whatsapp = useRef<HTMLButtonElement>(null)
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

  useEffect(() => {
    if (!toast || celebrating) return
    const timeout = window.setTimeout(() => setToast(null), 4500)
    return () => window.clearTimeout(timeout)
  }, [toast, celebrating])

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
    stageAwards.current = earnedStages(nextStatuses)
    journeyAwarded.current = progressOf(nextStatuses) === 100
    setAward(null)
    setToast(null)
    setCelebrating(false)
    setFromProgress(null)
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
    setAward(null)
    setFromProgress(null)
    goTo(id)
  }

  function navigate(target: string) {
    setNotice(null)
    if (target === 'Dashboard') goTo('dashboard')
    else if (target === 'Relatório de leads') showReport('leads')
    else if (target === 'Imóveis cadastrados') showReport('properties')
    else if (missions.some((item) => item.id === target && item.demo)) openMission(target)
    else note(`${target}: esta opção não está disponível no protótipo.`)
  }

  function backToJourney() {
    setExpanded(true)
    goTo('dashboard', 'journey')
  }

  function updateJourney(next: Statuses, stageIndex: number, completed?: Mission) {
    const progress = progressOf(next)
    const previous = progressOf(statuses)
    setStatuses(next)
    setFromProgress(previous)
    if (completed && !resolved(statuses[completed.id])) setToast(completed)
    const newlyEarned = [...earnedStages(next)].filter((index) => !stageAwards.current.has(index))
    newlyEarned.forEach((index) => stageAwards.current.add(index))
    if (newlyEarned.includes(stageIndex)) {
      setAward({ index: stageIndex, progress })
    } else if (award && !stages[award.index].missions.every((mission) => resolved(next[mission.id]))) {
      setAward(null)
    }
    if (progress === 100 && previous < 100 && !journeyAwarded.current) {
      journeyAwarded.current = true
      setCelebrating(true)
    }
  }

  function complete(item: Mission) {
    const index = stages.findIndex((stage) => stage.missions.includes(item))
    updateJourney({ ...statuses, [item.id]: 'done' }, index, item)
    backToJourney()
  }

  function simulate(scope: Simulation) {
    const index = currentStage(statuses)
    if (index < 0) return
    const pending = stages[index].missions.filter((item) => !resolved(statuses[item.id]))
    const nextMission = pending.find((item) => item.demo) ?? pending[0]
    const targets = scope === 'mission' ? [nextMission] : scope === 'stage' ? pending : missions.filter((item) => !resolved(statuses[item.id]))
    const updated = { ...statuses }
    targets.forEach((item) => { updated[item.id] = 'done' })
    const reviewStage = scope === 'journey' ? stages.reduce((last, stage, i) => stage.missions.some((item) => !resolved(statuses[item.id])) ? i : last, index) : index
    setSelected(reviewStage)
    setNotice(null)
    updateJourney(updated, reviewStage, targets.length === 1 ? targets[0] : undefined)
    backToJourney()
  }

  function revealOverlappedControl(target: HTMLElement) {
    if (!(target instanceof HTMLButtonElement) || !target.matches(':focus-visible') || !whatsapp.current) return
    const control = target.getBoundingClientRect()
    const floating = whatsapp.current.getBoundingClientRect()
    if (control.right > floating.left && control.left < floating.right && control.bottom > floating.top && control.top < floating.bottom) {
      window.scrollBy(0, control.bottom - floating.top + 12)
    }
  }

  const showReport = (report: string) => { setNotice(null); setAward(null); setFromProgress(null); goTo(report) }
  const title = mission?.name ?? (page === 'leads' ? 'Relatório de leads' : page === 'properties' ? 'Relatório de imóveis' : 'Dashboard')
  let content: ReactNode
  if (mission) {
    content = <MissionScreen key={mission.id} mission={mission} back={backToJourney} save={() => complete(mission)} />
  } else if (page !== 'dashboard') {
    content = <><button type="button" className={accentLink} onClick={() => goTo('dashboard')}><Icon name="left" size={18} />Voltar à Dashboard</button>
      {page === 'leads' ? <article className={`${panel} mt-3 bg-white`}><h2 className="text-xl font-bold text-ink">Lista detalhada</h2><p className="mt-3 text-muted">Nenhum lead no período. Os dados deste painel são fictícios.</p></article> : <PropertyIndicators report={() => note('Os totais acima representam o relatório simulado de imóveis.')} />}</>
  } else {
    content = <>
      <Journey statuses={statuses} expanded={expanded} selected={selected} setSelected={setSelected} toggle={() => setExpanded(!expanded)} award={award} dismissAward={() => setAward(null)} fromProgress={fromProgress} onControlFocus={revealOverlappedControl} open={openMission} skip={(id, next) => {
        const updated = { ...statuses, [id]: next }
        updateJourney(updated, selected)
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
              {page === 'dashboard' && <><IconButton label="Ajuda da Dashboard" icon="help" action={() => note('Selecione o cabeçalho da Jornada de Sucesso para explorar as etapas e missões recomendadas.')} /><IconButton label="Informações do painel" icon="copy" action={() => note('Dashboard demonstrativa · Site 999930 — INFOIDEIAS.')} /></>}
            </div>
            {page === 'dashboard' && <DemoControls demo={demo} change={chooseDemo} simulate={simulate} progress={progressOf(statuses)} />}
          </div>
          <div role="status" aria-live="polite">
            {notice && <div className="mb-3 flex items-center gap-2 rounded-md border border-[#cad7e1] bg-[#eaf1f6] px-3 text-ink">
              <Icon name="info" size={18} className="shrink-0" /><span className="flex-1 py-2 font-medium">{notice.text}</span><IconButton label="Dispensar mensagem" icon="close" action={() => setNotice(null)} />
            </div>}
          </div>
          {content}
        </main>
      </div>
      <button type="button" ref={whatsapp} aria-label="WhatsApp" title="WhatsApp" onClick={() => { note('WhatsApp: atendimento externo desativado no protótipo.'); window.scrollTo(0, 0) }} className="fixed right-6 bottom-6 z-10 grid size-14 place-items-center rounded-full bg-[#239e18] text-white shadow-[0_4px_12px_#0a231a39] hover:bg-[#198013]"><Icon name="whatsapp" size={26} /></button>
      <Intro open={intro} dismiss={dismiss} />
      <div className="fixed right-4 bottom-24 left-4 z-20 flex justify-end sm:left-auto sm:right-6">
        <div role="status" aria-live="polite">
          {toast && <div className="flex w-full max-w-94 items-center gap-3 rounded-xl border border-[#b7d5bd] bg-white py-2 pr-2 pl-3 shadow-lg">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#eaf4ec] text-success"><Icon name="check" size={18} /></span>
            <div className="min-w-0 flex-1"><p className="font-bold text-success">Missão concluída</p><p className="text-ink">{toast.name}</p></div>
            <IconButton label="Dispensar confirmação" icon="close" action={() => setToast(null)} />
          </div>}
        </div>
      </div>
      <JourneyCelebration open={celebrating} dismiss={() => setCelebrating(false)} returnToDashboard={() => {
        setCelebrating(false)
        setExpanded(false)
        goTo('dashboard', 'journey')
      }} />
    </div>
  )
}
