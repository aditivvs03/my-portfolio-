import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import './Statement.css'

const words = ["CONSTANTLY", "LEARNING.", "EVERY DAY,", "I'M EXPLORING", "SOMETHING NEW."]

export default function Statement() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })

  return (
    <section className="statement" ref={ref}>
      <div className="statement-inner">
        {words.map((word, i) => (
          <motion.div
            key={i}
            className="statement-word"
            initial={{ opacity: 0, y: 80, skewY: 4 }}
            animate={inView ? { opacity: 1, y: 0, skewY: 0 } : {}}
            transition={{ duration: 0.7, delay: i * 0.12, ease: [0.215, 0.61, 0.355, 1] }}
          >
            {word}
          </motion.div>
        ))}
        <motion.p
          className="statement-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.9 }}
        >
          From full stack web development to AI-powered cybersecurity —<br />
          I build things that matter.
        </motion.p>
      </div>
      <div className="statement-bg-text">BUILD</div>
    </section>
  )
}
