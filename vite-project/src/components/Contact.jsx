import { useState } from 'react'
import Icon from './Icon'
import Reveal from './Reveal'

export default function Contact({ portfolio }) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio contact from ${form.get('name')}`)
    const body = encodeURIComponent(`Name: ${form.get('name')}\nEmail: ${form.get('email')}\n\n${form.get('message')}`)
    window.location.href = `mailto:ambady.112s@gmail.com?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-grid">
        <Reveal className="contact-copy"><span className="section-eyebrow">Let&apos;s connect</span><h2>Have an idea worth building?</h2><p>Whether it&apos;s robotics, AI, embedded systems, or a thoughtful web experience, I&apos;d be glad to hear what you&apos;re working on.</p><div className="contact-details"><a href="mailto:ambady.112s@gmail.com"><Icon name="mail" /><span><small>Email</small><strong>ambady.112s@gmail.com</strong></span></a>{portfolio.socials.slice(0, 2).map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer"><Icon name={social.icon} /><span><small>{social.label}</small><strong>Connect with me</strong></span></a>)}</div></Reveal>
        <Reveal className="contact-form-wrap" delay={120}><form className="contact-form" onSubmit={handleSubmit}><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" type="text" placeholder="Your name" required /><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" placeholder="you@example.com" required /><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows="5" placeholder="Tell me about your project..." required /><button className="button button-primary" type="submit">Open email draft <Icon name="arrowUp" /></button>{submitted && <p className="form-note">Your email app should open with a draft message.</p>}</form></Reveal>
      </div>
    </section>
  )
}
