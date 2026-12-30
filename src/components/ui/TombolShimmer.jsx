import {motion, useReducedMotion} from "motion/react";

export default function TombolShimmer({children, className = "", ...props}) {
  const kurangiGerak = useReducedMotion();

  return (
    <motion.button
      whileTap={{scale: 0.96}}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      {children}
      {!kurangiGerak && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent"
          initial={{x: "-100%"}}
          animate={{x: "100%"}}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            repeatDelay: 1.6,
            ease: "easeInOut",
          }}
        />
      )}
    </motion.button>
  );
}
