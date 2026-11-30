export function withNeighbors<T>(items: T[]) {
  return items.map((item, index) => ({
    item,
    previous: items.at(index - 1) ?? item,
    next: items.at((index + 1) % items.length) ?? item,
  }))
}
