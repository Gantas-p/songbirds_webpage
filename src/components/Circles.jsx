import CtaButton from './CtaButton'

// The groups Claire runs. Each circle is its own block: a title (name, when
// and where), a description, the cost, and a button. To add a new group, copy one
// whole <article> … </article> block and change the words.
export default function Circles() {
  return (
    <section id="circles" className="section circles">
      <div className="section__body">
        <h2>Singing Circles</h2>

        <div className="circles__list">
          <article className="circle">
            <h3 className="circle__name">
              Women’s Singing circle | Monday evenings · Histon CB24
            </h3>
            <p className="circle__desc">
              A relaxed evening of singing together for women. No experience needed, no
              auditions, no need to read music. Come as you are, sing, and go
              home feeling lighter. Open to all with lived experience as a
              woman. All voices welcome.
            </p>
            <p>
              <strong>Cost:</strong> £5-£7 per session. Free taster sessions are
              available.
            </p>
            <p>More info and book your place:</p>
            <CtaButton className="circle__cta" />
          </article>

          <article className="circle">
            <h3 className="circle__name">
              Mother/Carer and baby circle | Starting early 2027 · Histon CB24
            </h3>
            <p className="circle__desc">
              Friendly day time singing circle with space for you and your
              little one. There is a comfortable mat for babies with a
              range of baby- toddler toys. We sing gentle and
              uplifting songs including harmonies and rounds, all taught by ear on the day.
              Sessions will last 1.5 hours with approximately 1 hour for singing
              and 30 mins for tea/coffee and cake.
            </p>
            <p>
              <strong>Cost:</strong> TBC. Free sessions for those who are 36+
              weeks.
            </p>
            <p>
              If you are interested in joining this group and would like to
              receive an email when spaces become available, please contact me.
            </p>
            <a className="cta cta--quiet circle__cta" href="#contact">
              Contact me
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
