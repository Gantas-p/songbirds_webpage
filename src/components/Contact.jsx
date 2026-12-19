import ContactForm from './ContactForm'
import SocialLinks from './SocialLinks'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="section__body">
        <h2>Get in touch</h2>
        <p>
          Questions about coming along, bringing children, or anything else?
          Send a message and I’ll get back to you.
        </p>

        <ContactForm />

        <SocialLinks className="contact__social" />
      </div>
    </section>
  )
}
