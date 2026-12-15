import { site } from '../data/site'
export default function Footer() {
  const { hours, contact, name, tagline } = site
  return (
    <footer id="visit" className="bg-plum text-linen py-16">
      <div className="mx-auto max-w-6xl px-5 grid md:grid-cols-3 gap-10">
        <div>
          <p className="font-display text-2xl font-bold">{name}</p>
          <p className="mt-2 text-linen/70">{tagline}</p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-saffron">Opening hours</h2>
          <dl className="mt-3 space-y-1">{hours.map(([d, t]) => <div key={d} className="flex justify-between gap-4"><dt>{d}</dt><dd className="text-linen/70">{t}</dd></div>)}</dl>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-saffron">Find us</h2>
          <address className="mt-3 not-italic space-y-1">
            <p>{contact.address}</p>
            <p><a className="underline" href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a></p>
            <p><a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a></p>
          </address>
        </div>
      </div>
      <p className="mx-auto max-w-6xl px-5 mt-12 text-sm text-linen/50">© {new Date().getFullYear()} {name}. All rights reserved.</p>
    </footer>
  )
}
