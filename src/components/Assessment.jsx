import { Check, Heart, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { assessmentItems, featurePhoto } from '../data/yannData.js'
import { SectionHeading } from './SectionHeading.jsx'
import { Reveal } from './Reveal.jsx'
import { handlePhotoFallback } from '../data/photoFallback.js'

export function Assessment() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="story-section assessment-section" id="assessment" aria-labelledby="assessment-title">
      <div className="page-shell assessment-layout">
        <div className="assessment-intro">
          <SectionHeading
            id="assessment-title"
            eyebrow="the podcast 🎙️"
            title="Your Expanded Universe."
            copy="The mic suits you."
          />
          <Reveal className="assessment-sticker" delay={0.12}>
            <Sparkles size={17} aria-hidden="true" />
            <span>guest audition 😉</span>
          </Reveal>

          <Reveal className="style-reference" delay={0.18} as="figure">
            <div className="style-reference__image-wrap">
              <img
                src={featurePhoto.src}
                srcSet={featurePhoto.srcSet}
                sizes="(max-width: 900px) 82vw, 340px"
                width="700"
                height="1050"
                loading="eager"
                fetchPriority="auto"
                decoding="auto"
                onError={(event) => handlePhotoFallback(event, featurePhoto)}
                alt={featurePhoto.alt}
              />
              <span className="style-reference__badge">{featurePhoto.label}</span>
            </div>
            <figcaption>
              <span>{featurePhoto.note}</span>

            </figcaption>
          </Reveal>
        </div>

        <div className="assessment-list">
          {assessmentItems.map((item, index) => (
            <motion.article
              className="assessment-card"
              key={item.label}
              initial={reduceMotion ? false : { x: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              whileHover={reduceMotion ? undefined : { x: -5 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="assessment-card__check">
                <Check size={19} strokeWidth={2.5} aria-hidden="true" />
              </span>
              <div>
                <h3>{item.label}</h3>
                <p>{item.note}</p>
              </div>
              {index === assessmentItems.length - 1 && (
                <Heart className="assessment-card__heart" size={18} fill="currentColor" aria-hidden="true" />
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
