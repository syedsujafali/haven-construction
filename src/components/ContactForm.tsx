import { useState, type FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
export default function ContactForm() {
  const [prepared, setPrepared] = useState(false)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = `Project inquiry from ${data.get('name')}`
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not provided'}\n\n${data.get('message')}`
    window.location.href = `mailto:chris@havenconstruction.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setPrepared(true)
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-row"><label htmlFor="name">Name <span>*</span><input id="name" name="name" autoComplete="name" placeholder="Your name" required maxLength={120}/></label><label htmlFor="email">Email <span>*</span><input id="email" name="email" type="email" autoComplete="email" placeholder="Your email address" required maxLength={200}/></label></div>
    <label htmlFor="phone">Phone<input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" maxLength={40}/></label>
    <label htmlFor="message">Message <span>*</span><textarea id="message" name="message" placeholder="Tell us about your project…" rows={4} required maxLength={5000}/></label>
    <div className="form-bottom"><button className="button button-navy" type="submit">Submit <ArrowUpRight size={17}/></button><span className="form-note">Opens your email app to send your inquiry.</span></div>
    {prepared && <p className="form-status" role="status"><CheckCircle2 size={17}/> Your inquiry is prepared. Please send it from your email app, or email chris@havenconstruction.com directly.</p>}
  </form>
}
