// Palette tones defined in styles/globals.css. A `tone-*` class sets --tone on
// an element; its children then use text-tone, bg-tone/10, border-tone/30.
export type Tone = "brand" | "ember" | "ochre" | "sage" | "teal" | "rose"

// Default rotation for lists of peers (projects, companies, quotes). Brand is
// left out on purpose: it marks actions, not categories.
export const TONE_CYCLE: Tone[] = ["teal", "ochre", "rose", "sage", "ember"]

export function toneAt(index: number, cycle: Tone[] = TONE_CYCLE): Tone {
  return cycle[index % cycle.length]
}

export function toneClass(tone: Tone) {
  return `tone-${tone}`
}
