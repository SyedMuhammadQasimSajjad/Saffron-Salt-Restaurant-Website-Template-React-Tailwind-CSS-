import { site } from '../data/site'
import Plate from './Plate'
const bg = ["bg-saffron", "bg-pistachio", "bg-chili", "bg-plum"]
export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-6xl px-5 pb-20">
      <h2 className="font-display text-4xl md:text-5xl font-extrabold mb-10">Around the restaurant</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {site.gallery.map((g, i) => (
          <figure key={g.caption} className={`rounded-3xl overflow-hidden ${bg[i % 4]}`}>
            {g.image
              ? <img src={g.image} alt={g.caption} className="w-full aspect-square object-cover" loading="lazy" />
              : <div className="p-6"><Plate variant={i} className="w-full" /></div>}
            <figcaption className={`px-4 py-3 text-sm font-semibold ${i === 3 || i === 2 ? "text-linen" : "text-plum"}`}>{g.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
