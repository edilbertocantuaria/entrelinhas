import { useId, type ReactNode } from 'react'
import { cn } from '@/shared/utils'
import { useIllustrations } from './illustration'

/** Nome da guia de IA do app. */
export const ESTHER = 'Esther'

/** Estrelinha de quatro pontas, centrada em (x, y). */
const sparkle = (x: number, y: number, r: number) =>
  `M${x} ${y - r}Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y}Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r}Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y}Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r}Z`

// Cores próprias da Esther (céu noturno): iguais no tema claro e no escuro.
const INK = '#1b1442'
const LILAC = '#a594f9'
const WING = '#5440b8'
const FACE = '#c9bcff'
const AMBER = '#ffc94d'
const GOLD = '#f2b84b'
const BEAK = '#f2a63a'
const STAR = '#fff4c9'
const MOON = '#ffe29a'
const PAPER = '#fffaf0'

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
        <Plumage id={plume} />
        <EyeGlow id={glow} />
      </defs>

      {/* céu, com um halo na borda */}
      <circle cx="20" cy="20" r="20" fill={`url(#${sky})`} />
      <circle cx="20" cy="20" r="19.3" fill="none" stroke="#c7b8ff" strokeOpacity="0.45" strokeWidth="0.9" />
      {/* lua crescente e estrelas */}
      <path d="M33.6 5.2a4.2 4.2 0 1 0 1.9 7.4 3.4 3.4 0 1 1-1.9-7.4Z" fill={MOON} />
      <path d={sparkle(7.4, 9.6, 1.9)} fill={STAR} className="ill-twinkle" />
      <path d={sparkle(5.6, 25.5, 1.3)} fill={STAR} className="ill-twinkle" style={{ animationDelay: '0.9s' }} />
      <path d={sparkle(34.4, 23.4, 1.5)} fill={STAR} className="ill-twinkle" style={{ animationDelay: '1.7s' }} />

      <Feather />
      <Body plume={plume} />
      <Wings pose="acenando" still />
      <Belly />
      <Eyes look="open" glow={glow} />
      <Gem />
      <Beak />
    </svg>
  )
}

// ---------- Esther de corpo inteiro ----------

/**
 * Poses da Esther para os momentos do app:
 * - `acenando`: boas-vindas, dia livre, primeira meta;
 * - `escrevendo`: diário (com caderno e pena);
 * - `lendo`: resumos e estudos (com livro aberto);
 * - `dormindo`: dia fechado (olhos fechados e "z");
 * - `comemorando`: tudo feito (asas para cima e estrelinhas);
 * - `perdida`: busca vazia, página que não existe, erro (com "?");
 * - `treinando`: fitness (com halter).
 */
export type EstherPose = 'acenando' | 'escrevendo' | 'lendo' | 'dormindo' | 'comemorando' | 'perdida' | 'treinando'

type Look = 'open' | 'down' | 'side' | 'closed' | 'happy'

const LOOK: Record<EstherPose, Look> = {
  acenando: 'open',
  escrevendo: 'down',
  lendo: 'down',
  dormindo: 'closed',
  comemorando: 'happy',
  perdida: 'side',
  treinando: 'open',
}

/**
 * A Esther inteira, pousada num galho, com uma aura de magia em volta.
 * Flutua de leve, pisca e cintila (tudo some com "reduzir movimento"). Decorativa: o texto fica no balão.
 */
export function EstherMascot({ pose = 'acenando', size = 112, className }: { pose?: EstherPose; size?: number; className?: string }) {
  const id = useId().replace(/:/g, '')
  const plume = `${id}-plumagem`
  const glow = `${id}-brilho`
  const aura = `${id}-aura`
  const holds = pose === 'lendo' || pose === 'escrevendo' || pose === 'treinando'
  return (
    <svg viewBox="-2 -1 44 40" width={size} height={(size * 40) / 44} aria-hidden className={cn('ill-enter shrink-0 overflow-visible', className)}>
      <defs>
        <Plumage id={plume} />
        <EyeGlow id={glow} />
        <radialGradient id={aura}>
          <stop offset="0" stopColor={LILAC} stopOpacity="0.45" />
          <stop offset="0.65" stopColor={LILAC} stopOpacity="0.14" />
          <stop offset="1" stopColor={LILAC} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* aura, lua e estrelas */}
      <circle cx="20" cy="21" r="20" fill={`url(#${aura})`} className="ill-breathe" />
      <path d="M33.6 2.2a4.2 4.2 0 1 0 1.9 7.4 3.4 3.4 0 1 1-1.9-7.4Z" fill={MOON} />
      <path d={sparkle(4.2, 9, 1.7)} fill={GOLD} className="ill-twinkle" />
      <path d={sparkle(2.6, 27, 1.2)} fill={LILAC} className="ill-twinkle" style={{ animationDelay: '0.8s' }} />
      <path d={sparkle(37.6, 26, 1.4)} fill={GOLD} className="ill-twinkle" style={{ animationDelay: '1.6s' }} />

      {/* galho com folha */}
      <path d="M1 36.4h37" stroke="#8a5a3c" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M34 36.2q2.8-3.6 6-2.6-2.2 3.2-6 2.6Z" fill="#7cc4a0" />

      <g className="esther-float">
        <g transform={pose === 'perdida' ? 'rotate(-6 20 34)' : undefined}>
          <Feather />
          <Body plume={plume} />
          <Wings pose={pose} />
          <Belly />
          {/* pés no galho */}
          <path
            d="M15.4 34.2l-1 2.1M16.7 34.5v2M18 34.2l1 2.1M22 34.2l-1 2.1M23.3 34.5v2M24.6 34.2l1 2.1"
            stroke={BEAK}
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <Eyes look={LOOK[pose]} glow={glow} />
          <Gem still={pose === 'dormindo'} />
          <Beak open={pose === 'comemorando'} />
          <Prop pose={pose} />
          {holds && (
            // pontas das asas segurando o objeto
            <>
              <ellipse cx="12.9" cy="29" rx="1.6" ry="2.2" fill={WING} />
              <ellipse cx="27.1" cy="29" rx="1.6" ry="2.2" fill={WING} />
            </>
          )}
        </g>
        <Extras pose={pose} />
      </g>
    </svg>
  )
}

/**
 * A Esther falando: ela à esquerda e um balão com o texto, como um personagem que acompanha a pessoa.
 * `small` usa o avatar redondo (para avisos curtos dentro de listas). Com as ilustrações desligadas
 * em Ajustes, ela aparece como avatar, mas continua presente.
 */
export function EstherSays({
  pose = 'acenando',
  small = false,
  size = 104,
  children,
  className,
}: {
  pose?: EstherPose
  small?: boolean
  size?: number
  children: ReactNode
  className?: string
}) {
  const showArt = useIllustrations('core')
  const full = showArt && !small
  return (
    <div className={cn('flex items-end gap-2 text-left', className)}>
      {full ? <EstherMascot pose={pose} size={size} /> : <EstherAvatar size={small ? 36 : 48} />}
      <div className={cn('relative min-w-0 flex-1 rounded-2xl bg-primary-soft px-3.5 py-2.5', full ? 'mb-7' : 'mb-1')}>
        <span aria-hidden className={cn('absolute -left-1.5 size-3 rotate-45 rounded-[2px] bg-primary-soft', full ? 'bottom-5' : 'bottom-3')} />
        <p className="relative text-[11px] font-medium tracking-wide text-primary uppercase">{ESTHER}</p>
        <div className="relative text-[14px] leading-snug">{children}</div>
      </div>
    </div>
  )
}

// ---------- Peças ----------

function Plumage({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={LILAC} />
      <stop offset="1" stopColor="#6d55d8" />
    </linearGradient>
  )
}

function EyeGlow({ id }: { id: string }) {
  return (
    <radialGradient id={id}>
      <stop offset="0" stopColor="#ffd36e" stopOpacity="0.75" />
      <stop offset="1" stopColor="#ffd36e" stopOpacity="0" />
    </radialGradient>
  )
}

/** Pena dourada atrás da asa. */
function Feather() {
  return (
    <>
      <path d="M29.5 32c4-3.5 5-9 3.2-13.5-2.6 1.6-4.8 5.6-4.6 10.8Z" fill={GOLD} />
      <path d="M29.6 31.9 32.2 19.5" stroke={STAR} strokeWidth="0.8" strokeLinecap="round" />
    </>
  )
}

/** Corpo e tufos das orelhas. */
function Body({ plume }: { plume: string }) {
  return (
    <>
      <path d="M10.5 19c0-6 4.2-9.5 9.5-9.5s9.5 3.5 9.5 9.5v6.5c0 5.6-4.2 9-9.5 9s-9.5-3.4-9.5-9Z" fill={`url(#${plume})`} />
      <path d="M11.8 13.1 10.4 6.9l4.9 3.6Z" fill={LILAC} />
      <path d="M28.2 13.1l1.4-6.2-4.9 3.6Z" fill={LILAC} />
    </>
  )
}

/** Asas: junto ao corpo, uma acenando ou as duas para cima. */
function Wings({ pose, still = false }: { pose: EstherPose; still?: boolean }) {
  const left = 'M10.6 21.5c-1.4 3.4-.8 7.2 1.8 9.3.4-3 .2-6.2-1.8-9.3Z'
  const right = 'M29.4 21.5c1.4 3.4.8 7.2-1.8 9.3-.4-3-.2-6.2 1.8-9.3Z'
  const rightUp = 'M29.3 21.2c1.6-3.4 3.6-6.2 5.9-7.8.4 3.6-1.6 8-5.9 11Z'
  const leftUp = 'M10.7 21.2c-1.6-3.4-3.6-6.2-5.9-7.8-.4 3.6 1.6 8 5.9 11Z'
  if (still || (pose !== 'acenando' && pose !== 'comemorando'))
    return (
      <>
        <path d={left} fill={WING} />
        <path d={right} fill={WING} />
      </>
    )
  return (
    <>
      <path d={pose === 'comemorando' ? leftUp : left} fill={WING} className={pose === 'comemorando' ? 'ill-wave' : undefined} />
      <path d={rightUp} fill={WING} className="ill-wave" style={{ animationDelay: '0.3s' }} />
    </>
  )
}

/** Barriga clara com penas em V. */
function Belly() {
  return (
    <>
      <path d="M14.5 27c0-2.6 2.5-4.4 5.5-4.4s5.5 1.8 5.5 4.4c0 3.2-2.5 5.5-5.5 5.5s-5.5-2.3-5.5-5.5Z" fill="#e9e3ff" />
      <path d="M17 26.7q1.5 1.2 3 0q1.5 1.2 3 0M17.8 29.3q1.1 1 2.2 0q1.1 1 2.2 0" fill="none" stroke={LILAC} strokeWidth="0.9" strokeLinecap="round" />
    </>
  )
}

/** Disco facial e olhos: abertos (olhando em frente, para baixo ou de lado), fechados ou sorrindo. */
function Eyes({ look, glow }: { look: Look; glow: string }) {
  const discs = (
    <>
      <ellipse cx="15.8" cy="17.8" rx="5" ry="4.8" fill={FACE} />
      <ellipse cx="24.2" cy="17.8" rx="5" ry="4.8" fill={FACE} />
    </>
  )
  if (look === 'closed' || look === 'happy') {
    // fechados: arco para baixo; sorrindo: arco para cima
    const bend = look === 'closed' ? 1.7 : -2.4
    const y = look === 'closed' ? 18 : 18.8
    return (
      <>
        {discs}
        <path d={`M13.2 ${y}q2.6 ${bend} 5.2 0M21.6 ${y}q2.6 ${bend} 5.2 0`} fill="none" stroke={INK} strokeWidth="0.95" strokeLinecap="round" />
      </>
    )
  }
  const [dx, dy] = look === 'down' ? [0, 0.9] : look === 'side' ? [1.1, -0.3] : [0, 0]
  return (
    <>
      {discs}
      <circle cx="15.8" cy="17.8" r="5.4" fill={`url(#${glow})`} />
      <circle cx="24.2" cy="17.8" r="5.4" fill={`url(#${glow})`} />
      <circle cx="15.8" cy="17.8" r="3.6" fill={AMBER} />
      <circle cx="24.2" cy="17.8" r="3.6" fill={AMBER} />
      <g className="esther-blink">
        <circle cx={16.1 + dx} cy={18 + dy} r="1.9" fill={INK} />
        <circle cx={23.9 + dx} cy={18 + dy} r="1.9" fill={INK} />
        <circle cx={16.8 + dx} cy={17.2 + dy} r="0.65" fill="#fffdf2" />
        <circle cx={24.6 + dx} cy={17.2 + dy} r="0.65" fill="#fffdf2" />
      </g>
    </>
  )
}

/** Gema-estrela na testa. */
function Gem({ still = false }: { still?: boolean }) {
  return <path d={sparkle(20, 12.4, 1.8)} fill="#fff1b8" className={still ? undefined : 'esther-gem'} opacity={still ? 0.6 : undefined} />
}

function Beak({ open = false }: { open?: boolean }) {
  return open ? (
    <>
      <path d="M18.3 20.3h3.4L20 22.2Z" fill={BEAK} />
      <path d="M18.8 22.3h2.4L20 23.6Z" fill="#d9822b" />
    </>
  ) : (
    <path d="M20 20.4l-1.6 2.3h3.2Z" fill={BEAK} />
  )
}

/** O que a Esther segura em cada pose. */
function Prop({ pose }: { pose: EstherPose }) {
  if (pose === 'lendo')
    return (
      <>
        <path d="M12.4 25.4 20 26.4l7.6-1v6.8l-7.6 1-7.6-1Z" fill="#3f8f8a" />
        <path d="M13.2 25.2q3.4-.9 6.8.7v6.3q-3.4-1.6-6.8-.7ZM26.8 25.2q-3.4-.9-6.8.7v6.3q3.4-1.6 6.8-.7Z" fill={PAPER} />
        <path
          d="M14.6 27.2q2.1-.4 4.2.5M14.6 28.9q2.1-.4 4.2.5M21.2 27.7q2.1-.9 4.2-.5M21.2 29.4q2.1-.9 4.2-.5"
          fill="none"
          stroke={LILAC}
          strokeWidth="0.5"
          strokeLinecap="round"
        />
      </>
    )
  if (pose === 'escrevendo')
    return (
      <>
        <g transform="rotate(-6 18 29)">
          <rect x="13" y="25.6" width="10" height="7" rx="0.8" fill={PAPER} />
          <rect x="13" y="25.6" width="1.3" height="7" rx="0.6" fill="#3f8f8a" />
          <path d="M15.4 27.5h5.8M15.4 29.1h5.8M15.4 30.7h3.4" stroke={LILAC} strokeWidth="0.5" strokeLinecap="round" />
        </g>
        {/* pena de escrever, com tinta que brilha */}
        <path d="M21.6 31.2 31.8 20.2" stroke="#b08a3e" strokeWidth="0.5" strokeLinecap="round" />
        <path d="M31.8 20.2c-2.6.6-5.4 3.4-7.2 7l1.2 1c2.6-2.6 5.2-5 6-8Z" fill={STAR} stroke={GOLD} strokeWidth="0.4" />
        <path d={sparkle(21.4, 31.6, 1.1)} fill={GOLD} className="ill-twinkle" style={{ animationDuration: '1.6s' }} />
      </>
    )
  if (pose === 'treinando')
    return (
      <>
        <path d="M11 28.8h18" stroke="#5b5675" strokeWidth="1.1" strokeLinecap="round" />
        <rect x="9.4" y="25.9" width="2.4" height="5.8" rx="0.6" fill="#2f2a4a" />
        <rect x="28.2" y="25.9" width="2.4" height="5.8" rx="0.6" fill="#2f2a4a" />
      </>
    )
  return null
}

/** Detalhes em volta: "z" do sono, "?" da dúvida, estrelinhas da festa, gota do treino. */
function Extras({ pose }: { pose: EstherPose }) {
  if (pose === 'dormindo')
    return (
      <g fill={LILAC} fontWeight="700" fontFamily="inherit">
        <text x="29.5" y="12" fontSize="4" className="esther-zz">
          z
        </text>
        <text x="32.6" y="8.2" fontSize="3" className="esther-zz" style={{ animationDelay: '0.6s' }}>
          z
        </text>
        <text x="35" y="5.2" fontSize="2.2" className="esther-zz" style={{ animationDelay: '1.2s' }}>
          z
        </text>
      </g>
    )
  if (pose === 'perdida')
    return (
      <text x="31" y="12.5" fontSize="7" fontWeight="700" fill={GOLD} className="ill-pulse">
        ?
      </text>
    )
  if (pose === 'comemorando')
    return (
      <>
        <path d={sparkle(7.5, 4.5, 1.5)} fill={GOLD} className="ill-twinkle" style={{ animationDelay: '0.2s' }} />
        <path d={sparkle(31.5, 2.5, 1.2)} fill={STAR} className="ill-twinkle" style={{ animationDelay: '0.7s' }} />
        <path d={sparkle(1.5, 17, 1.1)} fill="#7cc4a0" className="ill-twinkle" style={{ animationDelay: '1.1s' }} />
        <path d={sparkle(38.5, 17, 1.3)} fill="#ff9fb2" className="ill-twinkle" style={{ animationDelay: '0.4s' }} />
        <circle cx="12" cy="3" r="0.7" fill="#ff9fb2" />
        <circle cx="27" cy="5" r="0.6" fill="#7cc4a0" />
      </>
    )
  if (pose === 'treinando') return <path d="M31.6 10.4c.9 1.3 1.4 2.1 1.4 2.8a1.4 1.4 0 0 1-2.8 0c0-.7.5-1.5 1.4-2.8Z" fill="#8fd3ff" className="ill-pulse" />
  return null
}
