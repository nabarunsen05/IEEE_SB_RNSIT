"use client";

import { motion, useReducedMotion } from "framer-motion";

const groupVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.075,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 36 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 155, damping: 17, mass: 0.75 },
  },
};

export default function Pop({ children, delay = 0, className = "" }) {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return <div className={className || undefined}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.91, y: 36 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ type: "spring", stiffness: 155, damping: 17, mass: 0.75, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

<<<<<<< HEAD
export function PopGroup({ children, className = "", amount = 0.08 }) {
=======
export function PopGroup({ children, className = "", amount = "some", style }) {
>>>>>>> main
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return (
      <div className={className || undefined} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      variants={groupVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function PopItem({ children, className = "" }) {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return <div className={className || undefined}>{children}</div>;
  }

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
