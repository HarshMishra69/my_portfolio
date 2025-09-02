"use client"

import { motion, useScroll } from "framer-motion"

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div aria-hidden="true" className="fixed top-0 left-0 right-0 h-0.5 bg-transparent z-50">
      <motion.div className="h-0.5 bg-primary" style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }} />
    </motion.div>
  )
}
