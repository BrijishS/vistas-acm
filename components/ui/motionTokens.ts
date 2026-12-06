export const motionDurations = {
  fast: 0.2,
  tab: 0.28,
  modal: 0.25,
  heading: 0.62,
  reveal: 0.42,
  page: 0.48,
  activation: 0.8,
} as const;

export const motionEase = [0.22, 1, 0.36, 1] as const;

export const motionStagger = {
  children: 0.055,
  delay: 0.04,
} as const;
