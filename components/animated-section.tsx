"use client"

import type React from "react"

import { motion } from "framer-motion"

export function AnimatedSection({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-20 py-10 md:py-14">
      <motion.h2
        className="text-2xl md:text-3xl font-semibold mb-6 flex items-center gap-3"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -20% 0px" }}
        transition={{ duration: 0.4 }}
      >
        <span className="inline-block h-5 w-1.5 bg-secondary rounded-sm" aria-hidden="true" />
        <a href={`#${id}`} className="hover:underline underline-offset-4">
          {title}
        </a>
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.4, delay: 0.05 }}
      >
        {children}
      </motion.div>
    </section>
  )
}
