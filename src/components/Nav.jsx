import { useState } from 'react'
import { site } from '../data/site'
const links = [["Menu", "#menu"], ["Our story", "#about"], ["Gallery", "#gallery"], ["Visit", "#visit"]]
export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-30 bg-linen/90 backdrop-blur border-b border-plum/10">
      <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
        <a href="#top" className="font-display text-xl font-bold">{site.name}</a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map(([l, h]) => <a key={h} href={h} className="hover:text-chili">{l}</a>)}
          <a href="#reserve" className="rounded-full bg-plum text-linen px-5 py-2 hover:bg-chili transition-colors">Reserve</a>
        </nav>
        <button className="md:hidden p-2" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav className="md:hidden px-5 pb-5 flex flex-col gap-4 font-medium">
          {[...links, ["Reserve", "#reserve"]].map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
        </nav>
      )}
    </header>
  )
}
