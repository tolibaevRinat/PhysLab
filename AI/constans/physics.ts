// Powered by OnSpace.AI
// Physical constants
export const PHYSICS = {
  G: 9.81, // Acceleration due to gravity (m/s²)
  PI: Math.PI, // π
  TWO_PI: 2 * Math.PI,
  E: Math.E, // Euler's number
  SPEED_OF_LIGHT: 299792458, // m/s
  PLANCK: 6.626e-34, // Joule·seconds
  BOLTZMANN: 1.38e-23, // J/K
  AVOGADRO: 6.022e23, // mol⁻¹
} as const;

// Pendulum defaults
export const PENDULUM_DEFAULTS = {
  LENGTH: 1.0, // meters
  ANGLE: 20, // degrees
  MIN_LENGTH: 0.5,
  MAX_LENGTH: 2.0,
  MIN_ANGLE: 5,
  MAX_ANGLE: 45,
} as const;

// Inclined plane defaults
export const INCLINED_PLANE_DEFAULTS = {
  ANGLE: 30, // degrees
  FRICTION: 0.3,
  MIN_ANGLE: 10,
  MAX_ANGLE: 60,
  MIN_FRICTION: 0,
  MAX_FRICTION: 1,
} as const;

// Spring defaults
export const SPRING_DEFAULTS = {
  STIFFNESS: 50, // N/m
  MASS: 0.5, // kg
  MIN_STIFFNESS: 10,
  MAX_STIFFNESS: 100,
  MIN_MASS: 0.1,
  MAX_MASS: 2.0,
} as const;

// Calculate pendulum period
export const pendulumPeriod = (length: number): number =>
  PHYSICS.TWO_PI * Math.sqrt(length / PHYSICS.G);

// Calculate spring period
export const springPeriod = (mass: number, stiffness: number): number =>
  PHYSICS.TWO_PI * Math.sqrt(mass / stiffness);

// Calculate inclined acceleration
export const inclinedAcceleration = (
  angleDeg: number,
  friction: number,
): number => {
  const rad = (angleDeg * Math.PI) / 180;
  return PHYSICS.G * (Math.sin(rad) - friction * Math.cos(rad));
};
