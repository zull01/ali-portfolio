"use client";
import React from "react";
import { motion, Variants } from "framer-motion";

const defaultVariants: Variants = {
  hidden: { y: 0, opacity: 0, filter: "blur(8px)" },
  visible: { y: -8, opacity: 1, filter: "blur(0px)" },
};

export function HrLine() {
  return (
    <motion.hr
      variants={defaultVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      transition={{
        yoyo: Infinity,
        delay: 0.3,
        ease: "easeOut",
      }}
      className="w-11/12 mx-auto"
    />
  );
}
