export function isWideCard(index: number, count: number) {
  const isFirst = index === 0
  const isLast = index === count - 1
  const pairsBelowFirstAreUneven = (count - 1) % 2 === 1
  return isFirst || (isLast && pairsBelowFirstAreUneven)
}
