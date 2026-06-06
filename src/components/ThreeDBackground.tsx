/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function ThreeDBackground() {
  // Elements that float in space, corresponding to testing, intelligence, and academic topics.
  const floatingElements = [
    { text: '?', size: 'text-5xl', left: '10%', delay: 0, duration: 25 },
    { text: '∑', size: 'text-4xl', left: '75%', delay: 4, duration: 30 },
    { text: 'f(x)', size: 'text-3xl', left: '22%', delay: 8, duration: 20 },
    { text: 'π', size: 'text-5xl', left: '88%', delay: 12, duration: 28 },
    { text: '✔', size: 'text-2xl', left: '45%', delay: 6, duration: 24 },
    { text: '[]', size: 'text-3xl', left: '60%', delay: 14, duration: 32 },
    { text: 'λ', size: 'text-4xl', left: '5%', delay: 10, duration: 27 },
    { text: '{ }', size: 'text-2xl', left: '90%', delay: 2, duration: 18 },
  ];

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#0a0f1d] text-slate-600/10 pointer-events-none">
      {/* Dynamic 3D perspective grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgb(99, 102, 241, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgb(99, 102, 241, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          transform: 'perspective(500px) rotateX(45deg) scale(1.5) translateY(-20%)',
          transformOrigin: 'top center',
        }}
      />

      {/* Floating Glowing Neon Orbs */}
      <motion.div
        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full filter blur-[120px] opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(79,70,229,0.35) 0%, rgba(79,70,229,0) 70%)',
        }}
        animate={{
          x: [0, 30, -10, 0],
          y: [0, -20, 30, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full filter blur-[150px] opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(147,51,234,0.25) 0%, rgba(147,51,234,0) 70%)',
        }}
        animate={{
          x: [0, -40, 20, 0],
          y: [0, 30, -30, 0],
          scale: [1, 0.95, 1.08, 1],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute top-[20%] right-[10%] w-[35vw] h-[35vw] rounded-full filter blur-[100px] opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, rgba(6,182,212,0) 70%)',
        }}
        animate={{
          scale: [0.85, 1.15, 0.85],
          x: [0, 20, -20, 0],
          y: [0, 15, -15, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Academic Floating Elements */}
      <div className="absolute inset-0 select-none">
        {floatingElements.map((el, idx) => (
          <motion.div
            key={idx}
            className={`absolute ${el.size} font-mono font-bold text-indigo-400/5 select-none`}
            style={{ left: el.left, bottom: '-10%' }}
            initial={{ y: 0, opacity: 0, rotate: 0 }}
            animate={{
              y: '-110vh',
              opacity: [0, 1, 1, 0],
              rotate: 360,
            }}
            transition={{
              duration: el.duration,
              delay: el.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {el.text}
          </motion.div>
        ))}
      </div>

      {/* Grid lights / subtle lines */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
    </div>
  );
}
