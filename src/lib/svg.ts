function removeUntilNoneLeft(text: string, pattern: RegExp) {
  let previous
  let current = text
  do {
    previous = current
    current = current.replace(pattern, "")
  } while (current !== previous)
  return current
}

export function silhouetteInCurrentColor(source: string) {
  const inner = source.replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, "")
  const withoutTitlesOrStyles = removeUntilNoneLeft(
    inner,
    /<(title|style)>[\s\S]*?<\/\1>/g
  )
  return {
    viewBox: source.match(/viewBox="([^"]+)"/)?.[1],
    body: withoutTitlesOrStyles.replace(/\s(?:class|fill)="[^"]*"/g, "").trim(),
  }
}
