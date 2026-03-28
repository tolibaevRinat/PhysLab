export type ExperimentCategory =
  | "mechanics"
  | "electricity"
  | "optics"
  | "thermodynamics";

export type Difficulty = "easy" | "medium" | "hard";

export type SimulationState = "idle" | "playing" | "paused";

export type ExperimentComponent =
  | "PendulumScene"
  | "InclinedPlane"
  | "SpringScene";

export interface Experiment {
  id: string;
  titleKey: string;
  category: ExperimentCategory;
  difficulty: Difficulty;
  isNew: boolean;
  component: ExperimentComponent | null;
  descriptionKey: string;
}

export interface ExperimentProgress {
  id: string;
  userId: string;
  experimentId: string;
  completed: boolean;
  score: number;
  attempts: number;
  lastAccessedAt: string;
}
