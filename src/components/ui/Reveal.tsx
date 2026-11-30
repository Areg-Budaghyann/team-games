import { motion, type HTMLMotionProps } from 'motion/react'

type Props = HTMLMotionProps<'div'> & {
  /** Задержка появления, секунды */
  delay?: number
  /** Сдвиг по вертикали при появлении, px */
  y?: number
  as?: 'div' | 'li' | 'section' | 'article' | 'aside'
}

/** Плавное появление блока при прокрутке (один раз) */
export function Reveal({ delay = 0, y = 28, as = 'div', children, ...rest }: Props) {
  const Comp = motion[as] as typeof motion.div
  return (
    <Comp
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  )
}
