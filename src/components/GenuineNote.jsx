import { Heart, Quote, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Reveal } from './Reveal.jsx'
import { extraPhotos } from '../data/yannData.js'

export function GenuineNote() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="story-section genuine-section" id="genuine" aria-labelledby="genuine-title">
      <div className="genuine-haze genuine-haze--one" aria-hidden="true" />
      <div className="genuine-haze genuine-haze--two" aria-hidden="true" />
      <div className="page-shell genuine-wrap">
        <Reveal className="genuine-kicker">
          <Heart size={16} fill="currentColor" aria-hidden="true" />
          one soft moment, just for you
        </Reveal>

        <motion.article
          className="genuine-card"
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Quote className="genuine-card__quote" size={48} strokeWidth={1.2} aria-hidden="true" />
          <Sparkles className="genuine-card__sparkle" size={24} aria-hidden="true" />
          <p className="eyebrow">okay, no teasing for ten seconds…</p>
          <h2 id="genuine-title">No rizz for ten seconds.</h2>
          <p className="genuine-card__body">
            Between the NASA jokes and website talk, you genuinely seem like someone interesting to know. I figured showing you what I can build would be more fun than simply telling you.
          </p>
          <p className="genuine-card__signature">Ten seconds over. Resume flirting. — Mahak</p>
        </motion.article>
        <div className="yann-portraits" aria-label="Two more moments">
          {extraPhotos.map((photo) => (
            <Reveal key={photo.id} as="figure" className="style-reference yann-portrait">
              <div className="style-reference__image-wrap">
                <img src={photo.src} srcSet={photo.srcSet} sizes="(max-width: 600px) 80vw, 320px" alt={photo.alt} loading="lazy" decoding="async" width="650" height="700" />
              </div>
              <figcaption><span>{photo.label}</span><small>{photo.note}</small></figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
