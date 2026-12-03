type GetFormattedDateProps = {
  date: string | number | Date
  options?: Intl.DateTimeFormatOptions
  locale?: Intl.LocalesArgument
}

export function getFormattedDate({ date, options = {}, locale = "en-US" }: GetFormattedDateProps) {
  const formatOptions: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
    // Frontmatter dates ("2026-02-12") are parsed as UTC midnight; formatting
    // them in a local zone west of UTC would show the previous day.
    timeZone: "UTC",
    ...options,
  }

  return new Date(date).toLocaleDateString(locale, formatOptions)
}
