import SocialLinks from './SocialLinks'

// Claire's introduction. This section is also the main place search engines
// learn what Histon Songbirds is, so the copy names plainly what it is and who
// it is for. Edit the words to sound like you — just keep it warm and clear.
export default function About() {
  return (
    <section id="about" className="section about">
      <div className="section__body">
        <h2>About me</h2>

        {/* Space for Claire's photo. When it is ready, put it in
            public/images/ and replace this line with:
            <img className="about__photo" src="/images/your-photo.jpg" alt="Claire" /> */}
        <div className="about__photo" aria-hidden="true" />

        <p>
          Hi, I’m Claire- Histon based mum of two who likes to sing.
        </p>
        <p>
          Histon Songbirds started as a group of friends, learning songs
          together in my living room. Since then I have been leading a regular
          Women’s Singing circle in Histon. I teach a mix of harmonies, rounds
          and uplifting songs by ear, adding new layers in every session.
        </p>
        <p>
          There are no auditions and no pressure to perform. The songs are
          taught by ear, in a "call-and-response" style. If you have been
          meaning to sing again, or to try for the first time, this is a safe
          place to start.
        </p>
        <p style={{ color: "#177123" }}>
          <strong>You do not need to be a singer — all voices are welcome.</strong>
        </p>
        <p>
          I am in the process of training as a song leader with Singing Mamas
          and hope to start a mother and baby group in 2027. This will be a
          singing circle for mothers and carers who can come with or without
          their children.
        </p>

        <SocialLinks className="about__social" />
      </div>
    </section>
  )
}
