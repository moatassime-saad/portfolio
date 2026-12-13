import type { ReactNode } from 'react'

/*
 * The frame every chapter after the hero shares: number, rule, headline,
 * one short paragraph (optional), then the chapter's visual.
 */
export function Chapter({
  id,
  number,
  headline,
  intro,
  dark = false,
  aside,
  children,
}: {
  id: string
  number: string
  headline: string
  intro?: string
  /** Near-black section. Chapters alternate between white and near-black. */
  dark?: boolean
  /** Sits at the right end of the bar, across from the chapter number. */
  aside?: ReactNode
  children: ReactNode
}) {
  return (
    <section className={dark ? 'chapter chapter--dark' : 'chapter'} id={id}>
      <div className="chapter__inner">
        <div className="chapter-bar">
          <span className="t-num">{number}</span>
          {aside}
        </div>
        <h2 className="chapter-headline">{headline}</h2>
        {intro && (
          <p className="chapter-intro">
            <Marked text={intro} />
          </p>
        )}
        {children}
      </div>
    </section>
  )
}

export function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="tags">
      {tags.map((tag) => (
        <li className="tag" key={tag}>
          {tag}
        </li>
      ))}
    </ul>
  )
}

/* Text where the words between == and == get a hand-drawn marker behind them. */
export function Marked({ text }: { text: string }) {
  return text.split(/==(.+?)==/).map((part, i) =>
    i % 2 ? (
      <mark className="marker" key={i}>
        {part}
      </mark>
    ) : (
      part
    ),
  )
}

/* A name of two words, one word per line. */
export function StackedWords({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word) => (
        <span key={word}>{word} </span>
      ))}
    </>
  )
}
