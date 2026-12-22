const paths = {
  trophy: 'M8 21h8m-4-4v4M7 4h10v8a5 5 0 0 1-10 0V4ZM7 6H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4',
  medal: 'm8 12-4-9h5l3 6 3-6h5l-4 9m2 4a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-8 0 1.5 1.5 2.5-3',
  chevron: 'm6 9 6 6 6-6',
  right: 'm9 6 6 6-6 6',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  left: 'M20 12H5m6-6-6 6 6 6',
  check: 'm5 12 4 4L19 6',
  close: 'm6 6 12 12M18 6 6 18',
  search: 'm21 21-4.3-4.3M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  globe: 'M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Zm9 9a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  house: 'm3 11 9-7 9 7m-3-2v11h-5v-6h-2v6H6V9',
  user: 'M20 21H4v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4Zm-4-13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  trend: 'm3 17 6-6 4 4 7-8m-4 0h4v4',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  screen: 'M3 4h18v13H3zm9 13v4m-4 0h8',
  grid: 'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z',
  page: 'M5 3h14v18H5zm3 5h8m-8 4h8m-8 4h5',
  settings: 'm10 3-.7 2.2-2 .9-2.1-.7-2 3.4 1.6 1.6v2.4l-1.6 1.6 2 3.4 2.1-.7 2 .9.7 2.2h4l.7-2.2 2-.9 2.1.7 2-3.4-1.6-1.6v-2.4l1.6-1.6-2-3.4-2.1.7-2-.9L14 3Zm5 8.6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  users: 'M15 21H3v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4Zm6 0v-2a4 4 0 0 0-3-3.9M12 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm4-3a3 3 0 0 1 0 6',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-9 12a3 3 0 0 0 6 0',
  help: 'M9 9a3 3 0 1 1 4 2.8c-1 .4-1 1.3-1 2.2m0 3h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
  copy: 'M8 8h12v12H8zm8 0V4H4v12h4',
  menu: 'M3 6h18M3 12h18M3 18h18',
  lab: 'M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M8 15h8',
  refresh: 'M20 7v5h-5M4 17v-5h5m-4-1a7 7 0 0 1 12-5l3 4m-16 4 3 4a7 7 0 0 0 12-5',
  info: 'M12 11v6m0-10h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
  flag: 'M5 21V4m0 1c5-5 9 4 14 0v11c-5 4-9-5-14 0',
  tag: 'M3 4h8l9 9-7 7-9-9zm4 4h.01',
  whatsapp: 'M20.5 11.8a8.5 8.5 0 0 1-12.6 7.5L4 20.5l1.2-3.8a8.5 8.5 0 1 1 15.3-4.9Zm-10-3.8-.8-.7c-.4-.2-1.2.7-1.2 1.8 0 2.6 3.7 5.8 6.3 5.8.9 0 1.8-.7 1.8-1.3l-2-1.1-.8 1c-1.7-.6-2.9-1.7-3.6-3.3l.8-.8Z',
}

export type IconName = keyof typeof paths

export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

export function JourneyArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 340 172" className="mx-auto h-auto w-full max-w-75">
      <defs><linearGradient id="hill" x2="0" y2="1"><stop stopColor="#dfedf5"/><stop offset="1" stopColor="#eff6fa"/></linearGradient></defs>
      <path d="M40 151a109 109 0 0 1 208 0Z" fill="url(#hill)" />
      <path d="M48 151h239M69 125h149M88 101h110" fill="none" stroke="#cfdfeb" strokeDasharray="3 6" strokeLinecap="round" />
      <circle cx="252" cy="56" r="48" fill="#fff3df" />
      <path d="M49 150q24-36 66-37c19-1 36 5 54-7 17-11 30-24 49-44m-15 2 16-3-2 16" fill="none" stroke="#153f61" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="99" cy="115" r="9" fill="#fff" stroke="#153f61" strokeWidth="3"/>
      <circle cx="99" cy="115" r="4" fill="#f48b12"/>
      <circle cx="170" cy="105" r="9" fill="#fff" stroke="#153f61" strokeWidth="3"/>
      <circle cx="170" cy="105" r="4" fill="#f48b12"/>
      <g fill="none" stroke="#c86300" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M236 36h32v18c0 9-7 16-16 16s-16-7-16-16Zm0 5h-9v5a12 12 0 0 0 10 12m31-17h9v5a12 12 0 0 1-10 12m-15 12v10m-11 5v-5h22v5Zm11-60v-7m-12 9-4-5m28 5 4-5"/><path fill="#f48b12" stroke="none" d="m252 42 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z"/></g>
      <path d="M64 63v12m-6-6h12m224 36v12m-6-6h12" stroke="#789bb6" strokeWidth="2" strokeLinecap="round"/><circle cx="108" cy="54" r="3" fill="#a5bfd4"/><circle cx="274" cy="136" r="3" fill="#efab54"/>
    </svg>
  )
}
