import React from 'react'
import { motion } from 'framer-motion'

export default function MarqueeText({
  items,
  speed = 30,
  direction = 'left',
  separator = '•',
  className = '',
  itemClassName = '',
  itemStyle = {},
}) {
  const allItems = [...items, ...items] // duplicate for seamless loop

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="inline-flex"
        animate={{
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%']
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {allItems.map((item, index) => (
          <span key={index} className={`inline-flex items-center ${itemClassName}`} style={itemStyle}>
            {item}
            <span className="mx-4 opacity-60">{separator}</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
