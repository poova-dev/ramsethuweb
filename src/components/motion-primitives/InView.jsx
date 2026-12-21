import { motion } from 'motion/react';

export function InView({
  children,
  className = '',
  delay = 0,
  y = 20,
  blur = true,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y,
        filter: blur ? 'blur(6px)' : 'blur(0px)',
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
