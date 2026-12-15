import { site } from '../data/site'
export default function About() {
  const { about } = site
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 grid md:grid-cols-2 gap-12">
      <h2 className="font-display text-4xl md:text-5xl font-extrabold leading-tight">{about.title}</h2>
      <div>
        {about.paragraphs.map((p) => <p key={p} className="text-lg text-plum/80 mb-5">{p}</p>)}
        <dl className="mt-8 grid grid-cols-3 gap-4">
          {about.facts.map(([n, l]) => (
            <div key={l} className="border-t-4 border-saffron pt-3">
              <dt className="text-sm text-plum/70">{l}</dt>
              <dd className="font-display text-3xl font-extrabold">{n}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
