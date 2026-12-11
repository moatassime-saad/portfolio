import type { Way } from '../content'
import { StackedWords } from './Chapter'
import { WayIcon } from './WayIcon'

/*
 * A grid of eight equal cells: an icon, a two-word label and one short note
 * in each. Chapters 02 and 06 draw the same grid. A cell with a link is the
 * call to action: the whole cell is the link.
 */
export function Ways({ items }: { items: Way[] }) {
  return (
    <ul className="ways">
      {items.map((way) => {
        const cell = (
          <>
            <WayIcon name={way.icon} />
            <h3 className="way__label">
              <StackedWords text={way.label} />
            </h3>
            <p className="way__note">{way.note}</p>
          </>
        )
        return way.href ? (
          <li className="way way--link" key={way.label}>
            <a className="way__link" href={way.href}>
              {cell}
            </a>
          </li>
        ) : (
          <li className="way" key={way.label}>
            {cell}
          </li>
        )
      })}
    </ul>
  )
}
