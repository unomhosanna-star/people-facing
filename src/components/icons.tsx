type P = {className?: string; size?: number}
const base = (size = 18) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
})

export const Icon = {
  home: ({className, size}: P) => (
    <svg {...base(size)} className={className}><path d="M4 10.5 12 4l8 6.5V20H4z" /><path d="M10 20v-5h4v5" /></svg>
  ),
  compass: ({className, size}: P) => (
    <svg {...base(size)} className={className}><circle cx="12" cy="12" r="8.5" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></svg>
  ),
  library: ({className, size}: P) => (
    <svg {...base(size)} className={className}><rect x="4" y="4" width="4" height="16" rx="1" /><rect x="10" y="4" width="4" height="16" rx="1" /><path d="m16.5 5.2 3.4-.9 3 15.4-3.4.9z" transform="translate(-2 0)" /></svg>
  ),
  layers: ({className, size}: P) => (
    <svg {...base(size)} className={className}><path d="m12 4 8.5 4.5L12 13 3.5 8.5z" /><path d="m3.5 12.5 8.5 4.5 8.5-4.5" /><path d="m3.5 16.5 8.5 4.5 8.5-4.5" /></svg>
  ),
  file: ({className, size}: P) => (
    <svg {...base(size)} className={className}><path d="M6 3.5h8l4 4V20.5H6z" /><path d="M14 3.5v4h4M9 12h6M9 15.5h6" /></svg>
  ),
  card: ({className, size}: P) => (
    <svg {...base(size)} className={className}><rect x="3.5" y="5" width="17" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
  ),
  play: ({className, size}: P) => (
    <svg {...base(size)} className={className}><rect x="3.5" y="4.5" width="17" height="15" rx="2" /><path d="m10 9 5 3-5 3z" /></svg>
  ),
  bookmark: ({className, size, filled}: P & {filled?: boolean}) => (
    <svg {...base(size)} className={className} fill={filled ? 'currentColor' : 'none'}><path d="M6.5 3.5h11v17l-5.5-4-5.5 4z" /></svg>
  ),
  search: ({className, size}: P) => (
    <svg {...base(size)} className={className}><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
  ),
  arrow: ({className, size}: P) => (
    <svg {...base(size)} className={className}><path d="M4.5 12h15M14 6.5l5.5 5.5-5.5 5.5" /></svg>
  ),
  back: ({className, size}: P) => (
    <svg {...base(size)} className={className}><path d="M19.5 12h-15M10 6.5 4.5 12l5.5 5.5" /></svg>
  ),
  close: ({className, size}: P) => (
    <svg {...base(size)} className={className}><path d="m6 6 12 12M18 6 6 18" /></svg>
  ),
  menu: ({className, size}: P) => (
    <svg {...base(size)} className={className}><path d="M4 7h16M4 12h16M4 17h10" /></svg>
  ),
  download: ({className, size}: P) => (
    <svg {...base(size)} className={className}><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" /></svg>
  ),
  external: ({className, size}: P) => (
    <svg {...base(size)} className={className}><path d="M14 4.5h5.5V10M19.5 4.5 11 13M17 14v5.5H4.5V7H10" /></svg>
  ),
  user: ({className, size}: P) => (
    <svg {...base(size)} className={className}><circle cx="12" cy="8.5" r="3.8" /><path d="M4.5 20c1.2-3.8 4.2-5.5 7.5-5.5s6.3 1.7 7.5 5.5" /></svg>
  ),
  plus: ({className, size}: P) => (
    <svg {...base(size)} className={className}><path d="M12 5v14M5 12h14" /></svg>
  ),
  bag: ({className, size}: P) => (
    <svg {...base(size)} className={className}><path d="M5 8h14l-1 12.5H6z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>
  ),
  linkedin: ({className, size}: P) => (
    <svg {...base(size)} className={className}><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.4-2.6s2.1 1 2.1 2.6v3" /></svg>
  ),
}

/** The People Facing mark: a single sculptural calla stem. Temporary until the real mark is designed. */
export function Mark({className, size = 26}: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M17.5 29c-.6-6.4-.2-11.3 1.6-15.4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M19.2 13.7c-4.6-.3-8.3-3-9.6-8.4 5.2-.6 10.4 1.4 12.6 5.6 1.1 2.1.3 3-3 2.8Z" fill="currentColor" />
      <path d="M19.4 13.3c1.5-2.9 4.4-4.4 7.6-4.1-1 3.3-3.6 5.2-7.6 4.1Z" fill="currentColor" opacity=".55" />
    </svg>
  )
}
