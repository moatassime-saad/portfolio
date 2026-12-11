import { contact, hero, links } from '../content'
import { available } from '../lib/actions'
import { Chapter } from './Chapter'
import { ActionLink, OpenFlag } from './HeroParts'

/* 09 Contact: the email address as the visual, then three links. */
export function Contact() {
  return (
    <Chapter
      id={contact.id}
      number={contact.chapter}
      headline={contact.headline}
      intro={hero.openToWork ? contact.intro : undefined}
      aside={<OpenFlag />}
      dark
    >
      <a className="contact__email" href={links.email}>
        {contact.email}
      </a>
      <div className="contact__links">
        {available(contact.actions).map((action) => (
          <ActionLink key={action.id} action={action} className="btn" />
        ))}
      </div>
      <p className="contact__foot t-label">
        <span>{hero.fullName}</span>
        <span>{hero.location}</span>
      </p>
    </Chapter>
  )
}
