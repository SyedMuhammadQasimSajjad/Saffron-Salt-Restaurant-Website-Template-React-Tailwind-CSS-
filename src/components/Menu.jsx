import { useState } from 'react'
import { site } from '../data/site'
export default function Menu() {
  const [active, setActive] = useState(0)
  const section = site.menu[active]
  return (
    <section id="menu" className="bg-plum text-linen py-20">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="font-display text-4xl md:text-5xl font-extrabold">The menu</h2>
        <div role="tablist" className="mt-8 flex flex-wrap gap-2">
          {site.menu.map((s, i) => (
            <button key={s.category} role="tab" aria-selected={i === active} onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2 text-sm font-semibold border-2 transition-colors ${i === active ? "bg-saffron border-saffron text-plum" : "border-linen/30 hover:border-saffron"}`}>
              {s.category}
            </button>
          ))}
        </div>
        <ul className="mt-10 space-y-7">
          {section.items.map((it) => (
            <li key={it.name}>
              <div className="flex items-baseline gap-3">
                <h3 className="font-display text-xl font-bold">{it.name}</h3>
                {it.tags.map((t) => <span key={t} className="text-xs font-bold text-pistachio border border-pistachio rounded px-1.5">{t}</span>)}
                <span className="flex-1 border-b-2 border-dotted border-linen/30 translate-y-[-4px]" aria-hidden="true" />
                <span className="font-display text-xl font-bold text-saffron">${it.price}</span>
              </div>
              <p className="mt-1 text-linen/70">{it.desc}</p>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-sm text-linen/60">{site.legend}</p>
      </div>
    </section>
  )
}
