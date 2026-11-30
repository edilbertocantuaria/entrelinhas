import { useId } from 'react'
import { cn } from '@/shared/utils'

/** Nome da guia de IA do app. */
export const ESTHER = 'Esther'

/** Estrelinha de quatro pontas, centrada em (x, y). */
const sparkle = (x: number, y: number, r: number) =>
  `M${x} ${y - r}Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y}Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r}Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y}Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r}Z`

/**
 * Avatar da Esther: uma coruja mística num céu de noite, com lua crescente, estrelas que cintilam,
 * olhos âmbar que brilham, uma gema-estrela na testa e a pena dourada atrás da asa.
 * As cores são próprias (céu noturno), para ela ter a mesma magia no tema claro e no escuro.
 * Pisca, cintila e a gema pulsa de leve (tudo some com "reduzir movimento").
 */
export function EstherAvatar({ size = 28, className, label }: { size?: number; className?: string; label?: string }) {
  // ids únicos para os degradês (pode haver várias Esthers na mesma tela)
  const id = useId().replace(/:/g, '')
  const sky = `${id}-ceu`
  const plume = `${id}-plumagem`
  const glow = `${id}-brilho`
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={cn('shrink-0', className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#2a1f63" />
          <stop offset="1" stopColor="#4b2f8f" />
        </linearGradient>
        <linearGradient id={plume} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a594f9" />
          <stop offset="1" stopColor="#6d55d8" />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor="#ffd36e" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffd36e" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* céu, com um halo na borda */}
      <circle cx="20" cy="20" r="20" fill={`url(#${sky})`} />
      <circle cx="20" cy="20" r="19.3" fill="none" stroke="#c7b8ff" strokeOpacity="0.45" strokeWidth="0.9" />
      {/* lua crescente e estrelas */}
      <path d="M33.6 5.2a4.2 4.2 0 1 0 1.9 7.4 3.4 3.4 0 1 1-1.9-7.4Z" fill="#ffe29a" />
      <path d={sparkle(7.4, 9.6, 1.9)} fill="#fff4c9" className="ill-twinkle" />
      <path d={sparkle(5.6, 25.5, 1.3)} fill="#fff4c9" className="ill-twinkle" style={{ animationDelay: '0.9s' }} />
      <path d={sparkle(34.4, 23.4, 1.5)} fill="#fff4c9" className="ill-twinkle" style={{ animationDelay: '1.7s' }} />

      {/* pena dourada */}
      <path d="M29.5 32c4-3.5 5-9 3.2-13.5-2.6 1.6-4.8 5.6-4.6 10.8Z" fill="#f2b84b" />
      <path d="M29.6 31.9 32.2 19.5" stroke="#fff4c9" strokeWidth="0.8" strokeLinecap="round" />

      {/* corpo e tufos */}
      <path d="M10.5 19c0-6 4.2-9.5 9.5-9.5s9.5 3.5 9.5 9.5v6.5c0 5.6-4.2 9-9.5 9s-9.5-3.4-9.5-9Z" fill={`url(#${plume})`} />
      <path d="M11.8 13.1 10.4 6.9l4.9 3.6Z" fill="#a594f9" />
      <path d="M28.2 13.1l1.4-6.2-4.9 3.6Z" fill="#a594f9" />
      {/* asas */}
      <path d="M10.6 21.5c-1.4 3.4-.8 7.2 1.8 9.3.4-3 .2-6.2-1.8-9.3Z" fill="#5440b8" />
      <path d="M29.4 21.5c1.4 3.4.8 7.2-1.8 9.3-.4-3-.2-6.2 1.8-9.3Z" fill="#5440b8" />
      {/* barriga com penas em V */}
      <path d="M14.5 27c0-2.6 2.5-4.4 5.5-4.4s5.5 1.8 5.5 4.4c0 3.2-2.5 5.5-5.5 5.5s-5.5-2.3-5.5-5.5Z" fill="#e9e3ff" />
      <path d="M17 26.7q1.5 1.2 3 0q1.5 1.2 3 0M17.8 29.3q1.1 1 2.2 0q1.1 1 2.2 0" fill="none" stroke="#a594f9" strokeWidth="0.9" strokeLinecap="round" />

      {/* disco facial e olhos que brilham */}
      <ellipse cx="15.8" cy="17.8" rx="5" ry="4.8" fill="#c9bcff" />
      <ellipse cx="24.2" cy="17.8" rx="5" ry="4.8" fill="#c9bcff" />
      <circle cx="15.8" cy="17.8" r="5.4" fill={`url(#${glow})`} />
      <circle cx="24.2" cy="17.8" r="5.4" fill={`url(#${glow})`} />
      <circle cx="15.8" cy="17.8" r="3.6" fill="#ffc94d" />
      <circle cx="24.2" cy="17.8" r="3.6" fill="#ffc94d" />
      <g className="esther-blink">
        <circle cx="16.1" cy="18" r="1.9" fill="#1b1442" />
        <circle cx="23.9" cy="18" r="1.9" fill="#1b1442" />
        <circle cx="16.8" cy="17.2" r="0.65" fill="#fffdf2" />
        <circle cx="24.6" cy="17.2" r="0.65" fill="#fffdf2" />
      </g>

      {/* gema-estrela na testa */}
      <path d={sparkle(20, 12.4, 1.8)} fill="#fff1b8" className="esther-gem" />
      {/* bico */}
      <path d="M20 20.4l-1.6 2.3h3.2Z" fill="#f2a63a" />
    </svg>
  )
}
