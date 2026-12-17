import {
  ArrowDown,
  Camera,
  Flame,
  Heart,
  Music2,
  Sparkles,
  Rocket,
} from 'lucide-react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { heroPhotos } from '../data/yannData.js'

const photoIcons = {
  care: Rocket,
  softball: Flame,
  music: Music2,
  campus: Heart,
}

function PhotoCard({ photo, index }) {
  const reduceMotion = useReducedMotion()
  const Icon = photoIcons[photo.id]
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const tiltX = useSpring(rotateX, { stiffness: 220, damping: 24 })
  const tiltY = useSpring(rotateY, { stiffness: 220, damping: 24 })

  const handleMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    rotateX.set(-((event.clientY - bounds.top) / bounds.height - 0.5) * 16)
    rotateY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 16)
  }
  const resetTilt = () => { rotateX.set(0); rotateY.set(0) }

  return (
    <motion.figure
      className={`photo-card ${photo.className}`}
      style={{ rotate: photo.rotate, rotateX: tiltX, rotateY: tiltY, transformPerspective: 720 }}
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
      initial={reduceMotion ? false : { opacity: 0, y: 32, rotate: photo.rotate * 1.8 }}
      animate={reduceMotion ? undefined : { opacity: 1, y: 0, rotate: photo.rotate }}
      whileHover={reduceMotion ? undefined : { y: -8, rotate: photo.rotate * 0.4, scale: 1.015 }}
      transition={{ duration: 0.65, delay: 0.32 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="photo-card__image-wrap">
        <img
          className="photo-card__image"
          src={photo.src}
          srcSet={photo.srcSet}
          sizes="(max-width: 767px) 43vw, (max-width: 1100px) 26vw, 280px"
          alt={photo.alt}
          width="700"
          height="875"
          loading={index === 0 ? 'eager' : 'lazy'}
          fetchPriority={index === 0 ? 'high' : 'low'}
          decoding="async"
        />
      </div>
      <figcaption>
        <span>
          <Icon size={15} strokeWidth={2} aria-hidden="true" />
          {photo.label}
        </span>
        <small>{photo.note}</small>
      </figcaption>
    </motion.figure>
  )
}

export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="hero story-section" id="intro" aria-labelledby="hero-title">
      <div className="hero__blob hero__blob--one" aria-hidden="true" />
      <div className="hero__blob hero__blob--two" aria-hidden="true" />
      <div className="hero__inner page-shell">
        <motion.div
          className="hero__copy"
          initial={reduceMotion ? false : { y: 24 }}
          animate={reduceMotion ? undefined : { y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow hero__eyebrow">
            <Sparkles size={15} strokeWidth={2.2} aria-hidden="true" />
            hey Yann… damn 😮‍💨
          </p>
          <h1 id="hero-title">
            NASA found a rocket. <em>I lost my damn focus.</em>
          </h1>
          <p className="hero__supporting">You asked for my website. I made you one instead. 😏</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#the-file">
              enter your universe 🚀
              <ArrowDown size={18} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <a className="text-link" href="#invitation">
              straight to the good part
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
          <aside className="privacy-sticker" aria-label="Photo privacy note">
            <Camera size={18} aria-hidden="true" />
            <span>
              <strong>unofficial demo:</strong> 100% code. 0% chill.
            </span>
          </aside>
        </motion.div>

        <div className="hero__visual" aria-label="Portrait moodboard of Yann">
          <div className="collage-doodle collage-doodle--loop" aria-hidden="true" />
          <span className="collage-note collage-note--top">Houston, send help 🔥</span>
          <div className="photo-collage">
            {heroPhotos.map((photo, index) => (
              <PhotoCard key={photo.id} photo={photo} index={index} />
            ))}
          </div>
          <span className="collage-note collage-note--bottom">RIP my morning coffee ☕</span>
        </div>
      </div>
      <a className="hero__scroll-cue" href="#the-file" aria-label="Keep going through what I made for you">
        <span>keep scrolling… 😈</span>
        <ArrowDown size={18} aria-hidden="true" />
      </a>
    </section>
  )
}
