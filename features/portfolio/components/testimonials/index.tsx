import { TESTIMONIALS_1, TESTIMONIALS_2 } from "../../data/testimonials"
import { Panel, PanelHeader, PanelTitle } from "../panel"
import { TestimonialItem } from "./testimonial-item"

// Static, fully readable cards in a lined grid: the featured quote spans the
// top row, the rest sit beneath it.
export function Testimonials() {
  const all = [...TESTIMONIALS_1, ...TESTIMONIALS_2]
  if (all.length === 0) return null

  const lead = all.find((t) => t.isFeatured) ?? all[0]
  const rest = all.filter((t) => t !== lead)

  return (
    <Panel id="testimonials">
      <PanelHeader>
        <PanelTitle icon="bubble">Kind words</PanelTitle>
      </PanelHeader>

      <div className="grid sm:grid-cols-2">
        <TestimonialItem {...lead} className="border-b border-line sm:col-span-2" />
        {rest.map((item, i) => (
          <TestimonialItem
            key={item.authorName}
            {...item}
            className={i % 2 === 0 ? "max-sm:border-b max-sm:border-line sm:border-r sm:border-line" : undefined}
          />
        ))}
      </div>
    </Panel>
  )
}
