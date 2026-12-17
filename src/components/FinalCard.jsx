import { Code2, Heart, Sparkles } from 'lucide-react'
import { Reveal } from './Reveal.jsx'

export function FinalCard() {
  return (
    <footer className="story-section final-section" id="final-card" aria-labelledby="final-title">
      <div className="page-shell">
        <Reveal className="final-card">
          <span className="final-card__spark final-card__spark--one" aria-hidden="true">
            <Sparkles />
          </span>
          <span className="final-card__spark final-card__spark--two" aria-hidden="true">
            <Heart fill="currentColor" />
          </span>
          <p className="eyebrow">until next time 💌</p>
          <h2 id="final-title">Until the next episode.</h2>
          <div className="final-card__rule" aria-hidden="true">
            <span />
            <Heart size={17} fill="currentColor" />
            <span />
          </div>
          <p className="final-card__for">If you smiled, I win. 😏</p>
          <p className="final-card__made-with">
            <Code2 size={17} aria-hidden="true" />
            Made with code & a little charm — Mahak.
          </p>
          <p className="final-card__for">Hamilton sequel? 🎙️</p>
        </Reveal>

        <div className="site-footnote">
          <p>An unofficial creative demo by Mahak Patel.</p>
          <p><a href="https://mahakpatel.com/" target="_blank" rel="noreferrer">My portfolio</a> · <a href="https://mspixelpulse.com/" target="_blank" rel="noreferrer">MSPixelPulse Web Solutions</a></p>
        </div>
      </div>
    </footer>
  )
}
