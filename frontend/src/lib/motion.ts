// Cinematic easing
export const EASE = [0.16, 1, 0.3, 1] as const;
export const EASE_IN = [0.65, 0, 0.35, 1] as const;

// Shared transition
export const transition = { duration: 0.8, ease: EASE };
export const transitionFast = { duration: 0.4, ease: EASE };

// Fade up — the core entrance
export const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition },
};

// Fade in
export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition },
};

// Scale in
export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition },
};

// Stagger container
export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

// Slide in from left
export const slideLeft = {
  hidden:  { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition },
};

// Slide in from right
export const slideRight = {
  hidden:  { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition },
};

// Float animation (continuous)
export const float = {
  animate: {
    y: [0, -12, 0],
    transition: { duration: 4, ease: 'easeInOut', repeat: Infinity },
  },
};

// Blink
export const blink = {
  animate: {
    opacity: [1, 0.3, 1],
    transition: { duration: 1.6, ease: 'easeInOut', repeat: Infinity },
  },
};

// Glow pulse
export const glowPulse = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(34,211,238,0.2)',
      '0 0 50px rgba(34,211,238,0.5)',
      '0 0 20px rgba(34,211,238,0.2)',
    ],
    transition: { duration: 2.5, ease: 'easeInOut', repeat: Infinity },
  },
};
