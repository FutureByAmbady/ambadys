import { useState } from 'react'
import emailjs from 'emailjs-com'
import Icon from './Icon'
import Reveal from './Reveal'

export default function Contact({ portfolio }) {
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent' | 'error'

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')

    try {
      await emailjs.sendForm(
        'service_36jkk5l',
        'template_88jtppe',
        form,
        'E-N-yfg2HQeCqAy6y'
      )
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-grid">
        <Reveal className="contact-copy">
          <span className="section-eyebrow">Let&apos;s connect</span>
          <h2>Have an idea worth building?</h2>
          <p>
            Whether it&apos;s robotics, AI, embedded systems, or a thoughtful web experience, I&apos;d be glad to hear what you&apos;re working on.
          </p>
          <div className="contact-details">
            <a href="mailto:ambady.112s@gmail.com">
              <Icon name="mail" />
              <span>
                <small>Email</small>
                <strong>ambady.112s@gmail.com</strong>
              </span>
            </a>
            {portfolio.socials.slice(0, 2).map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                <Icon name={social.icon} />
                <span>
                  <small>{social.label}</small>
                  <strong>Connect with me</strong>
                </span>
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal className="contact-form-wrap" delay={120}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" type="text" placeholder="Your name" required />
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" name="email" type="email" placeholder="you@example.com" required />
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows="5" placeholder="Tell me about your project..." required />
            <button className="button button-primary" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send Message'} <Icon name="arrowUp" />
            </button>
            {status === 'sent' && <p className="form-note">Message sent! I&apos;ll get back to you soon.</p>}
            {status === 'error' && <p className="form-note">Failed to send. Please email ambady.112s@gmail.com directly.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
