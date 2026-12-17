import { Code2, Coffee, Heart, Sparkles } from 'lucide-react'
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
          <p className="eyebrow">one last transmission…</p>
          <h2 id="final-title">Every great universe deserves its own website.</h2>
          <div className="final-card__rule" aria-hidden="true">
            <span />
            <Heart size={17} fill="currentColor" />
            <span />
          </div>
          <p className="final-card__made-with">
            One unofficial demo, a little bit of curiosity and zero help from NASA.
          </p>
          <p className="final-card__for">If this made you smile even once, I’m calling the mission a success.</p>
          <p className="final-card__made-with">
            <Code2 size={17} aria-hidden="true" />
            Made by Mahak with code,
            <Coffee size={17} aria-hidden="true" />
            caffeine & questionable levels of charm.
          </p>
          <p className="final-card__for">To be continued, perhaps. 🤍</p>
        </Reveal>

        <div className="site-footnote">
          <p>Unofficial creative demo by Mahak Patel, not an official Yann website.</p>
          <p><a href="https://mahakpatel.com/" target="_blank" rel="noreferrer">My portfolio</a> · <a href="https://mspixelpulse.com/" target="_blank" rel="noreferrer">MSPixelPulse Web Solutions</a></p>
        </div>
      </div>
    </footer>
  )
}
