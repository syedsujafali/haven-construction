import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Facebook, Mail, Menu, Phone, Plus, X } from 'lucide-react'
import Brand from './components/Brand'
import ContactForm from './components/ContactForm'
import testimonials from './data/testimonials.json'

const nav = [['Home', 'home'], ['Our Story', 'our-story'], ['Services', 'services'], ['Portfolio', 'portfolio'], ['Testimonials', 'testimonials'], ['Contact', 'contact']]
const image = (n: number) => `/images/our-portfolio-${n}.webp`
const galleries = { exterior: [1, 0, 3, 7, 2, 12, 4, 5, 6, 8, 9, 10, 11], interior: [13, 14, 16, 15, 19, 20, 17, 18, 21] }
type Modal = { type: 'image'; index: number } | { type: 'quote'; index: number } | null

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [category, setCategory] = useState<'exterior' | 'interior'>('exterior')
  const [expanded, setExpanded] = useState(false)
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const [modal, setModal] = useState<Modal>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)
  const photos = galleries[category]

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-15% 0px -60% 0px' })
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (paused || modal || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setSlide(s => (s + 1) % testimonials.length), 12000)
    return () => window.clearInterval(timer)
  }, [paused, modal])
  useEffect(() => {
    if (!modal) return
    lastFocus.current = document.activeElement as HTMLElement
    dialogRef.current?.showModal()
    closeRef.current?.focus()
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = original; lastFocus.current?.focus() }
  }, [!!modal])
  function movePhoto(direction: number) {
    setModal(current => current?.type === 'image' ? { type: 'image', index: (current.index + direction + photos.length) % photos.length } : current)
  }

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="container header-inner"><Brand/>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">{nav.map(([label, id]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>
    <main id="main">
      <section id="home" className="hero">
        <img className="hero-image" src={image(1)} alt="Haven Construction home with a landscaped garden and curved driveway" fetchPriority="high"/>
        <div className="hero-overlay"/>
        <div className="container hero-content"><div className="eyebrow light"><span/> A SMALL BUSINESS WITH INTEGRITY</div><h1>Haven Construction, Inc.</h1><p>Custom Homes, Additions,<br/>Historic Renovations, &amp; Preservations.</p><a className="button button-yellow" href="#portfolio">View Our Portfolio <ArrowUpRight size={18}/></a></div>
        <div className="hero-bottom container"><span>FAMILY OWNED. ESTABLISHED IN 1988.</span><a href="#our-story" aria-label="Discover our story"><ArrowDown size={18}/></a><span>BUILT ON TRUST. CRAFTED WITH CARE.</span></div>
      </section>

      <section id="our-story" className="section story-section">
        <div className="container story-grid">
          <div className="story-visual"><img src={image(0)} alt="Detailed exterior of a Haven Construction residential project" loading="lazy"/><div className="established"><span>Est.</span><strong>1988</strong><span>A foundation of integrity</span></div></div>
          <div className="story-copy"><div className="eyebrow"><span/> OUR STORY</div><h2>A Small Business with Integrity <span>Established in 1988</span></h2>
            <p>Established in 1988, Haven Construction is a family owned business that specializes in custom homes, renovation and historic preservation. As a small business we realize that protecting the customer starts with reliable and trustworthy employees. We strive to provide the best opportunities and insurance for our crew. This guarantees that the customer gets the attention to detail required to produce the highest quality finished product.</p>
            <p>We are committed to protecting the environment and our employees as we endeavor to provide the highest quality construction and design services. Thirty years of experience has proven that clear communication and strict attention to detail on the front end of the project ensures a problem free home when all of the dust is settled.</p>
            <p>Haven Construction is a versatile construction company. Our employees are skilled in a wide range of residential and commercial construction trades. The company is Licensed in the State of Virginia as a Class A Building, Electrical and HVAC contractor. We also own and operate two track style excavators and a track loader. We are fully equipped to build a home from the ground up. We are also fully equipped to provide superior tile, masonry and carpentry finish work.</p>
          </div>
        </div>
      </section>

      <section id="services" className="section services-section"><div className="container"><div className="section-heading"><div className="eyebrow"><span/> WHAT WE DO</div><h2>Our Services</h2></div><div className="services-grid">{[['Custom Homes', 1], ['Additions', 7], ['Historic Renovations', 6], ['Preservations', 2]].map(([name, n]) => <a className="service-card" href="#contact" key={name}><div className="service-image"><img src={image(Number(n))} alt={`${name} by Haven Construction`} loading="lazy"/></div><div className="service-label"><h3>{name}</h3><ArrowUpRight size={19}/></div></a>)}</div></div></section>

      <section id="portfolio" className="section portfolio-section"><div className="container"><div className="portfolio-heading"><div><div className="eyebrow"><span/> A CLOSER LOOK</div><h2>Our Portfolio</h2></div><div className="gallery-tabs" role="tablist" aria-label="Project category">{(['exterior', 'interior'] as const).map(c => <button id={`tab-${c}`} key={c} role="tab" aria-selected={category === c} aria-controls="project-gallery" className={category === c ? 'selected' : ''} onClick={() => { setCategory(c); setExpanded(false) }}>{c === 'exterior' ? 'Exterior Work' : 'Interior Work'}</button>)}</div></div>
      <div key={category} id="project-gallery" role="tabpanel" aria-labelledby={`tab-${category}`} className="portfolio-grid">{(expanded ? photos : photos.slice(0, 6)).map((n, index) => <button className="project-image" key={n} onClick={() => setModal({ type: 'image', index })} aria-label={`View ${category} project photograph ${index + 1}`}><img src={image(n)} alt={`Haven Construction ${category} project ${index + 1}`} loading="lazy"/><span className="image-expand"><Plus size={23}/></span></button>)}</div><div className="gallery-more"><button className="text-button" onClick={() => setExpanded(!expanded)}>{expanded ? 'Show Less' : `View All ${category === 'exterior' ? 'Exterior' : 'Interior'} Work`} {expanded ? <ArrowRight size={16}/> : <ArrowDown size={16}/>}</button><span>{expanded ? photos.length : 6} / {photos.length}</span></div></div></section>

      <section id="testimonials" className="section testimonials-section" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false) }}><div className="container"><div className="testimonials-heading"><div><div className="eyebrow light"><span/> WORDS FROM OUR CLIENTS</div><h2>Testimonials</h2></div><p>We establish lasting connections<br/>with our customers.</p></div>
        <div className="testimonials-grid" aria-live="off">{[0, 1].map((offset) => { const index = (slide + offset) % testimonials.length; const item = testimonials[index]; return <article className={`testimonial-card testimonial-${offset}`} key={`${index}-${offset}`}><span className="quote-mark" aria-hidden="true">“</span><blockquote>{item.text}</blockquote><div className="quote-bottom"><cite>{item.name}</cite><button onClick={() => setModal({ type: 'quote', index })}>Read full testimonial <ArrowUpRight size={14}/></button></div></article> })}</div>
        <div className="carousel-controls"><button className="carousel-arrow" onClick={() => setSlide((slide + 3) % 4)} aria-label="Previous testimonial"><ChevronLeft size={19}/></button><div className="carousel-dots">{testimonials.map((item, i) => <button className={slide === i ? 'selected' : ''} key={item.name} onClick={() => setSlide(i)} aria-label={`Show testimonial by ${item.name}`} aria-pressed={slide === i}/>)}</div><button className="carousel-arrow" onClick={() => setSlide((slide + 1) % 4)} aria-label="Next testimonial"><ChevronRight size={19}/></button></div>
      </div></section>

      <section id="contact" className="section contact-section"><div className="container"><div className="section-heading"><div className="eyebrow"><span/> LET’S TALK</div><h2>Contact Us</h2></div><div className="contact-grid"><div className="contact-details"><div className="owner"><img src="/images/contact-0.webp" alt="Christopher Clark, President of Haven Construction" loading="lazy"/><div><h3>Christopher Clark</h3><span>President</span><div className="small-rule"/></div></div><a href="mailto:chris@havenconstruction.com"><Mail size={18}/>chris@havenconstruction.com</a><a href="tel:+14342823674"><Phone size={18}/>(434) 282-3674</a><a href="https://www.facebook.com/havenconstructioninc/" target="_blank" rel="noreferrer"><Facebook size={18}/>Follow us on Facebook <ArrowUpRight size={14}/></a></div><ContactForm/></div></div></section>
    </main>
    <footer className="site-footer"><div className="container"><div className="footer-main"><Brand footer/><nav aria-label="Footer navigation">{nav.map(([name, id]) => <a key={id} href={`#${id}`}>{name}</a>)}</nav><div className="footer-contact"><a href="tel:+14342823674">(434) 282-3674</a><a href="mailto:chris@havenconstruction.com">chris@havenconstruction.com</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Haven Construction, Inc. All rights reserved.</span><a href="https://www.facebook.com/havenconstructioninc/" target="_blank" rel="noreferrer" aria-label="Haven Construction on Facebook"><Facebook size={17}/></a><a href="#home">Back to top <ArrowUpRight size={14}/></a></div></div></footer>
    {modal && <dialog ref={dialogRef} className={`modal ${modal.type === 'image' ? 'image-modal' : 'quote-modal'}`} onCancel={() => setModal(null)} onClick={event => { if (event.target === event.currentTarget) setModal(null) }} onKeyDown={event => { if (modal.type === 'image') { if (event.key === 'ArrowRight') movePhoto(1); if (event.key === 'ArrowLeft') movePhoto(-1) } }}><button ref={closeRef} className="modal-close" onClick={() => setModal(null)} aria-label="Close dialog"><X/></button>{modal.type === 'image' ? <><img src={image(photos[modal.index])} alt={`Haven Construction ${category} project ${modal.index + 1}`}/><div className="lightbox-controls"><button aria-label="Previous image" onClick={() => movePhoto(-1)}><ChevronLeft/></button><span>{modal.index + 1} / {photos.length}</span><button aria-label="Next image" onClick={() => movePhoto(1)}><ChevronRight/></button></div></> : <><div className="eyebrow"><span/> OUR CLIENTS</div><h2>{testimonials[modal.index].name}</h2><blockquote>{testimonials[modal.index].text}</blockquote></>}</dialog>}
  </>
}
export default App
