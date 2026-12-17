import { Check, Heart, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { assessmentItems, featurePhoto } from '../data/yannData.js'
import { SectionHeading } from './SectionHeading.jsx'
import { Reveal } from './Reveal.jsx'

export function Assessment() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="story-section assessment-section" id="assessment" aria-labelledby="assessment-title">
      <div className="page-shell assessment-layout">
        <div className="assessment-intro">
          <SectionHeading
            id="assessment-title"
            eyebrow="my completely unbiased verdict"
            title="Yann, even NASA needs a second opinion."
            copy="My completely fictional, highly biased assessment."
          />
          <Reveal className="assessment-sticker" delay={0.12}>
            <Sparkles size={17} aria-hidden="true" />
            <span>scientifically distracted</span>
          </Reveal>

          <Reveal className="style-reference" delay={0.18} as="figure">
            <div className="style-reference__image-wrap">
              <img
                src={featurePhoto.src}
                srcSet={featurePhoto.srcSet}
                sizes="(max-width: 900px) 82vw, 340px"
                width="700"
                height="1050"
                loading="lazy"
                fetchPriority="low"
                decoding="async"
                alt={featurePhoto.alt}
              />
              <span className="style-reference__badge">mission evidence</span>
            </div>
            <figcaption>
              <span>My web browser has never looked this good.</span>

            </figcaption>
          </Reveal>
        </div>

        <div className="assessment-list">
          {assessmentItems.map((item, index) => (
            <motion.article
              className="assessment-card"
              key={item.label}
              initial={reduceMotion ? false : { opacity: 0, x: 26 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              whileHover={reduceMotion ? undefined : { x: -5 }}
              viewport={{ once: true, amount: 0.4 }}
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
