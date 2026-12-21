import { motion } from 'motion/react';

const PRESETS = {
  'fade-in-blur': {
    container: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.04 },
      },
    },
    item: {
      hidden: { opacity: 0, y: 14, filter: 'blur(8px)' },
      visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      },
    },
  },
  blur: {
    container: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.03 },
      },
    },
    item: {
      hidden: { opacity: 0, filter: 'blur(10px)' },
      visible: {
        opacity: 1,
        filter: 'blur(0px)',
        transition: { duration: 0.4 },
      },
    },
  },
  slide: {
    container: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.04 },
      },
    },
    item: {
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
      },
    },
  },
  fade: {
    container: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.03 },
      },
    },
    item: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.35 } },
    },
  },
};

export function TextEffect({
  children,
  per = 'word',
  preset = 'fade-in-blur',
  as = 'p',
  className = '',
  delay = 0,
}) {
  const text = typeof children === 'string' ? children : String(children ?? '');
  const segments =
    per === 'char'
      ? text.split('')
      : per === 'line'
      ? text.split('\n')
      : text.split(/(\s+)/);

  const selected = PRESETS[preset] || PRESETS['fade-in-blur'];
  const MotionTag = motion[as] || motion.p;

  const containerVariants = {
    hidden: selected.container.hidden,
    visible: {
      ...selected.container.visible,
      transition: {
        ...selected.container.visible.transition,
        delayChildren: delay,
      },
    },
  };

  return (
    <MotionTag
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {segments.map((segment, index) => {
        if (/^\s+$/.test(segment) && per === 'word') {
          return <span key={index}>{segment}</span>;
        }
        return (
          <motion.span
            key={index}
            variants={selected.item}
            className={per === 'line' ? 'block' : 'inline-block'}
          >
            {segment === ' ' ? '\u00A0' : segment}
          </motion.span>
        );
      })}
    </MotionTag>
  );
}
