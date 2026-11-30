export function calendarDateInUtc(date: Date) {
  return date.toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  })
}
