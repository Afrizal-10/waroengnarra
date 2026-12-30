import {motion, useReducedMotion} from "motion/react";

export default function Reveal({children, delay = 0}) {
  const kurangiGerak = useReducedMotion();

  return (
    <motion.div
      initial={{opacity: 0, y: kurangiGerak ? 0 : 40}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.2}}
      transition={{duration: 0.9, ease: "easeOut", delay: delay / 1000}}
    >
      {children}
    </motion.div>
  );
}
