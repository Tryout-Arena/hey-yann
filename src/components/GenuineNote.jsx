import { Heart, Quote, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Reveal } from './Reveal.jsx'
import { extraPhotos } from '../data/yannData.js'
import { handlePhotoFallback } from '../data/photoFallback.js'

export function GenuineNote() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="story-section genuine-section" id="genuine" aria-labelledby="genuine-title">
      <div className="genuine-haze genuine-haze--one" aria-hidden="true" />
      <div className="genuine-haze genuine-haze--two" aria-hidden="true" />
      <div className="page-shell genuine-wrap">
        <Reveal className="genuine-kicker">
          <Heart size={16} fill="currentColor" aria-hidden="true" />
          plot twist 🤍
        </Reveal>

        <motion.article
          className="genuine-card"
          initial={reduceMotion ? false : { y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Quote className="genuine-card__quote" size={48} strokeWidth={1.2} aria-hidden="true" />
          <Sparkles className="genuine-card__sparkle" size={24} aria-hidden="true" />
          <h2 id="genuine-title">You got my attention.</h2>
          <p className="genuine-card__body">
            Funny, gorgeous and interesting. I’d like to know you off-screen.
          </p>
          <p className="genuine-card__signature">— Mahak 😏</p>
        </motion.article>
        <div className="yann-portraits" aria-label="Two more moments">
          {extraPhotos.map((photo) => (
            <Reveal key={photo.id} as="figure" className="style-reference yann-portrait">
              <div className="style-reference__image-wrap">
                <img src={photo.src} srcSet={photo.srcSet} sizes="(max-width: 600px) 44vw, 320px" alt={photo.alt} loading="eager" decoding="auto" onError={(event) => handlePhotoFallback(event, photo)} width="650" height="700" />
              </div>
              <figcaption><span>{photo.label}</span><small>{photo.note}</small></figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
