import { TESTIMONIALS_1, TESTIMONIALS_2 } from "../../data/testimonials"
import { Panel, PanelHeader, PanelTitle } from "../panel"
import { TestimonialItem } from "./testimonial-item"

// Static, fully readable cards: the first featured quote leads, the rest sit
// beneath it. (Was an auto-scrolling marquee that clipped quotes mid-read.)
export function Testimonials() {
  const all = [...TESTIMONIALS_1, ...TESTIMONIALS_2]
  if (all.length === 0) return null

  const lead = all.find((t) => t.isFeatured) ?? all[0]
  const rest = all.filter((t) => t !== lead)

  return (
    <Panel id="testimonials">
      <PanelHeader>
        <PanelTitle>Testimonials</PanelTitle>
      </PanelHeader>

      <div className="grid gap-3 p-4 sm:grid-cols-2">
        <TestimonialItem {...lead} size="lg" className="sm:col-span-2" />
        {rest.map((item) => (
          <TestimonialItem key={item.authorName} {...item} />
        ))}
      </div>
    </Panel>
  )
}
