/* 01, 02, 03: the small running numbers on lists and diagrams. */
export const pad = (n: number) => String(n).padStart(2, '0')

/* Puts a count of years where content.ts wrote {years}. */
export const withYears = (text: string, years: number) => text.replace('{years}', String(years))
