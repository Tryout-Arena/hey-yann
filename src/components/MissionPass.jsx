import { ArrowLeftRight, Code2, Flame, MapPin, Rocket, Sparkles } from 'lucide-react'
import { useState } from 'react'

export function MissionPass() {
  const [flipped, setFlipped] = useState(false)

  return (
    <button
      type="button"
      className={`mission-pass ${flipped ? 'mission-pass--flipped' : ''}`}
      onClick={() => setFlipped((value) => !value)}
      aria-pressed={flipped}
      aria-label={flipped ? 'Life skill exchange: your turn. Flip back to mission pass' : 'Flip the Hamilton mission pass to reveal the challenge'}
    >
      <span className="mission-pass__inner">
        <span className="mission-pass__face mission-pass__front" aria-hidden={flipped}>
          <span className="mission-pass__orbit" aria-hidden="true"><i /><i /><i /></span>
          <span className="mission-pass__top"><MapPin size={15} /> HAMILTON <Sparkles size={16} /></span>
          <span className="mission-pass__icon"><Rocket size={38} strokeWidth={1.65} /></span>
          <span className="mission-pass__title">Mission pass</span>
          <span className="mission-pass__hint"><ArrowLeftRight size={15} /> tap to flip</span>
        </span>
        <span className="mission-pass__face mission-pass__back" aria-hidden={!flipped}>
          <span className="mission-pass__top"><Code2 size={18} /> SKILL EXCHANGE <Flame size={18} /></span>
          <span className="mission-pass__icon"><Flame size={38} strokeWidth={1.65} /></span>
          <span className="mission-pass__title">My talent: websites.<br />Yours? Surprise me. 😏</span>
          <span className="mission-pass__hint"><ArrowLeftRight size={15} /> tap to flip back</span>
        </span>
      </span>
    </button>
  )
}
