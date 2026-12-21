import { Children } from 'react';
import { motion } from 'motion/react';

const ITEM_VARIANTS = {
  'blur-slide': {
    hidden: { opacity: 0, y: 24, scale: 0.97, filter: 'blur(6px)' },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    },
  },
  slide: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    },
  },
};

export function AnimatedGroup({
  children,
  className = '',
  preset = 'blur-slide',
  stagger = 0.08,
  delay = 0,
}) {
  const itemVariant = ITEM_VARIANTS[preset] || ITEM_VARIANTS['blur-slide'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className={className}
    >
      {Children.map(children, (child, idx) => (
        <motion.div key={idx} variants={itemVariant} className="h-full">
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
