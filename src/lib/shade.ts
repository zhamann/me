const INK_SHADES_DARKEST_FIRST = [".:", "-=", "+x", "oX"]

export interface ShadeRun {
  shade: number
  text: string
  start: number
}

export function shade(text: string) {
  const runs: ShadeRun[] = []
  let position = 0
  for (const char of text) {
    const last = runs.at(-1)
    const ink = INK_SHADES_DARKEST_FIRST.findIndex((characters) =>
      characters.includes(char)
    )
    const hasNoInk = /\s/.test(char)
    if (last && (hasNoInk || last.shade === ink)) last.text += char
    else runs.push({ shade: ink, text: char, start: position })
    position += char.length
  }
  return runs
}
