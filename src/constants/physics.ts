export const GRAVITY = 9.81;

export const PENDULUM_PARAMS = {
  lengthMin: 0.5,
  lengthMax: 2,
  lengthDefault: 1,
  angleMin: 5,
  angleMax: 45,
  angleDefault: 20,
} as const;

export const INCLINED_PLANE_PARAMS = {
  angleMin: 10,
  angleMax: 60,
  angleDefault: 30,
  frictionMin: 0,
  frictionMax: 1,
  frictionDefault: 0.3,
} as const;

export const SPRING_PARAMS = {
  stiffnessMin: 10,
  stiffnessMax: 100,
  stiffnessDefault: 50,
  massMin: 0.1,
  massMax: 2,
  massDefault: 0.5,
  amplitude: 0.5,
} as const;
