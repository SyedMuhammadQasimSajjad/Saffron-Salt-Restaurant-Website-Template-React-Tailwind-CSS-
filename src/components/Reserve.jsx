import { useState } from 'react'
import { site } from '../data/site'
const field = "w-full rounded-xl border-2 border-plum/20 bg-white px-4 py-3 focus:border-chili outline-none"
export default function Reserve() {
  const [status, setStatus] = useState("idle")
  async function onSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    try {
      if (site.reservationEndpoint) {
        const res = await fetch(site.reservationEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
        if (!res.ok) throw new Error()
      }
      setStatus("done")
    } catch { setStatus("error") }
  }
  return (
    <section id="reserve" className="bg-saffron py-20">
      <div className="mx-auto max-w-2xl px-5">
        <h2 className="font-display text-4xl md:text-5xl font-extrabold">Book a table</h2>
        <p className="mt-3 text-plum/80">Tell us when you're coming. We'll confirm by email.</p>
        {status === "done" ? (
          <p role="status" className="mt-8 rounded-2xl bg-plum text-linen p-6 font-semibold">Request sent. We'll email you to confirm your table.</p>
        ) : (
          <form onSubmit={onSubmit} className="mt-8 grid sm:grid-cols-2 gap-4">
            <label className="sm:col-span-2 font-semibold">Full name<input required name="name" className={field} /></label>
            <label className="font-semibold">Email<input required type="email" name="email" className={field} /></label>
            <label className="font-semibold">Guests
              <select name="guests" className={field}>{[1,2,3,4,5,6,7,8].map(n => <option key={n}>{n}</option>)}</select></label>
            <label className="font-semibold">Date<input required type="date" name="date" className={field} /></label>
            <label className="font-semibold">Time<input required type="time" name="time" className={field} /></label>
            <label className="sm:col-span-2 font-semibold">Notes (optional)<textarea name="notes" rows="3" className={field} /></label>
            {status === "error" && <p role="alert" className="sm:col-span-2 font-semibold text-chili">Couldn't send your request. Check your connection and try again.</p>}
            <button className="sm:col-span-2 rounded-full bg-plum text-linen py-3.5 font-semibold hover:bg-chili transition-colors">Request reservation</button>
          </form>
        )}
      </div>
    </section>
  )
}
