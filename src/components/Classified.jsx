import { KeyRound } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { classifiedItems } from '../data/yannData.js'
import { SectionHeading } from './SectionHeading.jsx'

export function Classified() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="story-section classified-section" id="classified" aria-labelledby="classified-title">
      <div className="classified-glow" aria-hidden="true" />
      <div className="page-shell">
        <SectionHeading
          id="classified-title"
          eyebrow="classified 🗝️"
          title="Three questions. 😉"
          align="center"
        />

        <div className="classified-board">
          <span className="classified-board__pin classified-board__pin--left" aria-hidden="true" />
          <span className="classified-board__pin classified-board__pin--right" aria-hidden="true" />
          <div className="classified-grid">
            {classifiedItems.map((item, index) => (
              <motion.article
                className="mystery-card"
                key={item}
                initial={reduceMotion ? false : { y: 8 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
                whileHover={reduceMotion ? undefined : { y: -5, rotate: index % 2 ? 0.5 : -0.5 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.42, delay: index * 0.055 }}
              >
                <h3>{item}</h3>
              </motion.article>
            ))}
          </div>
          <div className="classified-board__footer">
            <KeyRound size={18} aria-hidden="true" />
            <span>unlock in Hamilton 🔓</span>
          </div>
        </div>
      </div>
    </section>
  )
}
