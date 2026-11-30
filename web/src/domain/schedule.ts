import { differenceInCalendarMonths, getDaysInMonth, parseISO } from 'date-fns'
import { daysBetween, mondayOf, shift } from '@/shared/format'
import type { Repeat } from '@/domain/types'

/**
 * Em que dias uma repetição acontece. Fica fora de `recurrence.ts` para as metas
 * (`goals.ts`) poderem olhar a agenda sem criar um ciclo de imports.
 */

/** Dia da semana, com 0 = domingo. */
export const weekday = (date: string) => parseISO(date).getDay()
/** O dia cai no padrão (sem olhar início, fim ou dias pulados)? */
function matches(repeat: Repeat, date: string) {
  const interval = Math.max(1, repeat.interval)
  if (repeat.freq === 'daily') return daysBetween(repeat.start, date) % interval === 0
  if (repeat.freq === 'weekly') {
    const days = repeat.weekdays?.length ? repeat.weekdays : [weekday(repeat.start)]
    if (!days.includes(weekday(date))) return false
    return Math.round(daysBetween(mondayOf(repeat.start), mondayOf(date)) / 7) % interval === 0
  }
  const d = parseISO(date)
  const wanted = repeat.monthDay ?? parseISO(repeat.start).getDate()
  const day = Math.min(wanted, getDaysInMonth(d))
  if (d.getDate() !== day) return false
  return differenceInCalendarMonths(d, parseISO(repeat.start)) % interval === 0
}

/** Quantas ocorrências houve do início até o dia, contando ele (para "depois de N vezes"). */
function indexOf(repeat: Repeat, date: string) {
  let count = 0
  // limite de segurança: até 3 anos de dias
  for (let day = repeat.start, i = 0; day <= date && i < 1100; day = shift(day, 1), i++) if (matches(repeat, day)) count++
  return count
}

export function occursOn(repeat: Repeat, date: string) {
  if (date < repeat.start) return false
  if (repeat.end.type === 'date' && date > repeat.end.date) return false
  if (!matches(repeat, date)) return false
  if (repeat.end.type === 'count' && indexOf(repeat, date) > repeat.end.count) return false
  return true
}
