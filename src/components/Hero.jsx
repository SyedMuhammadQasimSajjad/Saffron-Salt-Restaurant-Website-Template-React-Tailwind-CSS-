import { site } from '../data/site'
import Plate from './Plate'
export default function Hero() {
  const { hero, tonight } = site
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-[1.02] tracking-tight">{hero.title}</h1>
        <p className="mt-6 text-lg max-w-md text-plum/80">{hero.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#reserve" className="rounded-full bg-chili text-white px-7 py-3 font-semibold hover:bg-plum transition-colors">{hero.primary}</a>
          <a href="#menu" className="rounded-full border-2 border-plum px-7 py-3 font-semibold hover:bg-plum hover:text-linen transition-colors">{hero.secondary}</a>
        </div>
      </div>
      <div className="relative">
        <div className="rounded-[2.5rem] bg-saffron p-8 md:p-12">
          {hero.image
              ? <img src={hero.image} alt={hero.imageAlt || "Signature dish"} className="w-full aspect-square object-cover rounded-[1.5rem]" />
              : <Plate variant={0} className="w-full" />}
        </div>
        <div className="absolute -bottom-6 left-4 md:-left-6 bg-plum text-linen rounded-2xl px-5 py-4 max-w-[16rem] shadow-xl">
          <p className="text-sm text-saffron font-semibold">{tonight.title}</p>
          <p className="font-display text-lg font-bold leading-snug">{tonight.name}</p>
          <p className="mt-1 text-sm">${tonight.price}</p>
        </div>
      </div>
    </section>
  )
}
