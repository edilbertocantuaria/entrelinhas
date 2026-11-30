import { parseISO } from 'date-fns'
import { fmt, shift } from '@/shared/format'
import { occursOn, weekday } from '@/domain/schedule'
import { marcoReachedOn } from '@/domain/goals'
import { PERIOD } from '@/domain/periods'
import type { Goal, LogEntry, RecurringTask, Repeat, Task } from '@/domain/types'

export { occursOn }

export const WEEKDAYS = [
  { value: 1, short: 'seg', long: 'segunda' },
  { value: 2, short: 'ter', long: 'terça' },
  { value: 3, short: 'qua', long: 'quarta' },
  { value: 4, short: 'qui', long: 'quinta' },
  { value: 5, short: 'sex', long: 'sexta' },
  { value: 6, short: 'sáb', long: 'sábado' },
  { value: 0, short: 'dom', long: 'domingo' },
]

const BUSINESS = [1, 2, 3, 4, 5]

/**
 * Regras ativas que acontecem no dia e não foram puladas. Com meta, ela precisa existir
 * e não pode ter chegado ao marco (a repetição de uma meta com marco não tem data para acabar).
 */
export function rulesOn(rules: RecurringTask[], goals: Goal[], logs: LogEntry[], date: string) {
  return rules.filter(rule => {
    if (rule.skipped.includes(date) || !occursOn(rule.repeat, date)) return false
    if (!rule.goalId) return true
    const goal = goals.find(item => item.id === rule.goalId)
    if (!goal) return false
    const reached = marcoReachedOn(goal, goals, logs)
    return !reached || date < reached
  })
}

/**
 * Ocorrências planejadas para um dia que ainda não viraram tarefa.
 * Uma tarefa da mesma meta no mesmo dia já conta como a ocorrência.
 */
export function plannedOn(rules: RecurringTask[], goals: Goal[], logs: LogEntry[], tasks: Task[], date: string) {
  return rulesOn(rules, goals, logs, date).filter(
    rule => !tasks.some(task => (task.ruleId === rule.id && task.occurrence === date) || (rule.goalId && task.goalId === rule.goalId && task.date === date)),
  )
}

const join = (items: string[]) => (items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} e ${items.at(-1)}`)

/** "Toda seg, qua e sex, até 31 de dez." */
export function describe(repeat: Repeat) {
  const n = Math.max(1, repeat.interval)
  let text: string
  if (repeat.freq === 'daily') text = n === 1 ? 'Todos os dias' : `A cada ${n} dias`
  else if (repeat.freq === 'weekly') {
    const days = [...(repeat.weekdays?.length ? repeat.weekdays : [weekday(repeat.start)])]
    const ordered = WEEKDAYS.filter(item => days.includes(item.value))
    if (n === 1 && days.length === 7) text = 'Todos os dias'
    else if (n === 1 && days.length === 5 && BUSINESS.every(day => days.includes(day))) text = 'Dias úteis (seg a sex)'
    else {
      const names = join(ordered.map(item => item.short))
      text = n === 1 ? `Toda ${names}` : `A cada ${n} semanas: ${names}`
    }
  } else {
    const day = repeat.monthDay ?? parseISO(repeat.start).getDate()
    text = n === 1 ? `Todo mês no dia ${day}` : `A cada ${n} meses no dia ${day}`
  }
  if (repeat.end.type === 'date') text += `, até ${fmt(repeat.end.date, "d 'de' MMM")}`
  if (repeat.end.type === 'count') text += `, ${repeat.end.count} ${repeat.end.count === 1 ? 'vez' : 'vezes'}`
  return text
}

/** Próximos dias em que a regra acontece, a partir de `from`. */
export function nextDates(rule: RecurringTask, from: string, limit = 3) {
  const out: string[] = []
  for (let day = from, i = 0; out.length < limit && i < 400; day = shift(day, 1), i++)
    if (!rule.skipped.includes(day) && occursOn(rule.repeat, day)) out.push(day)
  return out
}

/**
 * Até quando a tarefa da meta se repete: no prazo, ou sem fim quando a meta vale até um marco
 * (a data dela é só estimativa; a agenda para sozinha quando o marco acontece).
 */
export const repeatEndFor = (goal: Pick<Goal, 'deadline' | 'until'>): Repeat['end'] =>
  goal.deadline && !goal.until ? { type: 'date', date: goal.deadline } : { type: 'never' }

/** Dias da semana sugeridos para "N vezes por semana", espalhados para dar descanso. */
const SPREAD: Record<number, number[]> = { 1: [1], 2: [2, 4], 3: [1, 3, 5], 4: [1, 2, 4, 5], 5: BUSINESS, 6: [1, 2, 3, 4, 5, 6], 7: [0, 1, 2, 3, 4, 5, 6] }

/**
 * Repetição sugerida para a tarefa de uma meta nova. Nula quando a meta não pede tarefa fixa
 * (etapas de projeto e metas de soma, que têm só um lembrete mensal).
 */
export function suggestRepeat(goal: Pick<Goal, 'metric' | 'startDate' | 'deadline' | 'until'>): Repeat | null {
  const base = { start: goal.startDate, end: repeatEndFor(goal), interval: 1 }
  const m = goal.metric
  if (m.type === 'frequency') {
    // horas: dias úteis, para espalhar o tempo; vezes em períodos longos viram o equivalente por semana
    if (m.count === 'horas') return { ...base, freq: 'weekly', weekdays: BUSINESS }
    const perWeek = Math.ceil(m.min / (PERIOD[m.period ?? 'week'].avgDays / 7))
    return { ...base, freq: 'weekly', weekdays: SPREAD[Math.min(7, Math.max(1, perWeek))] }
  }
  if (m.type === 'days') return { ...base, freq: 'weekly', weekdays: [1, 2, 3, 4, 5, 6] }
  if (m.type === 'value') return { ...base, freq: 'weekly', weekdays: [1] }
  return null
}

/** Metas com tarefa que se repete: não entram nas sugestões da abertura do dia. */
export const scheduledGoals = (rules: RecurringTask[]) => new Set(rules.map(rule => rule.goalId).filter((id): id is string => !!id))

/** Repetição padrão quando não há sugestão: toda segunda, para a pessoa ajustar. */
export const defaultRepeat = (start: string): Repeat => ({ freq: 'weekly', interval: 1, weekdays: [1], start, end: { type: 'never' } })
