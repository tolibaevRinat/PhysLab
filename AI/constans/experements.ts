// Powered by OnSpace.AI
import {
  Experiment,
  ExperimentCategory,
  ExperimentDifficulty,
} from "@/types/experiment.types";

export const EXPERIMENTS: Experiment[] = [
  {
    id: "1",
    title: "Маятник",
    titleEn: "Pendulum",
    description:
      "Изучи колебания математического маятника. Наблюдай, как длина нити и начальный угол влияют на период колебаний.",
    category: "mechanics",
    difficulty: "easy",
    isNew: false,
    component: "PendulumScene",
    duration: "10 мин",
    objectives: [
      "Понять зависимость периода от длины нити",
      "Измерить период колебаний",
      "Проверить закон сохранения энергии",
    ],
    physicsLaw: "T = 2π√(L/g)",
  },
  {
    id: "2",
    title: "Наклонная плоскость",
    titleEn: "Inclined Plane",
    description:
      "Исследуй движение тела по наклонной плоскости с учётом трения. Найди критический угол скольжения.",
    category: "mechanics",
    difficulty: "easy",
    isNew: false,
    component: "InclinedPlane",
    duration: "12 мин",
    objectives: [
      "Исследовать влияние угла наклона",
      "Определить коэффициент трения",
      "Рассчитать ускорение тела",
    ],
    physicsLaw: "a = g(sin α − μ cos α)",
  },
  {
    id: "3",
    title: "Колебания пружины",
    titleEn: "Spring Oscillations",
    description:
      "Изучи гармонические колебания груза на пружине. Исследуй зависимость периода от жёсткости и массы.",
    category: "mechanics",
    difficulty: "medium",
    isNew: true,
    component: "SpringScene",
    duration: "15 мин",
    objectives: [
      "Измерить жёсткость пружины",
      "Изучить гармонические колебания",
      "Проверить закон Гука",
    ],
    physicsLaw: "T = 2π√(m/k)",
  },
  {
    id: "4",
    title: "Закон Ома",
    titleEn: "Ohm's Law",
    description:
      "Исследуй зависимость силы тока от напряжения в проводнике. Построй вольт-амперную характеристику.",
    category: "electricity",
    difficulty: "medium",
    isNew: false,
    component: null,
    duration: "20 мин",
    objectives: [
      "Измерить сопротивление проводника",
      "Построить ВАХ",
      "Проверить закон Ома",
    ],
    physicsLaw: "I = U/R",
  },
  {
    id: "5",
    title: "Линза",
    titleEn: "Thin Lens",
    description:
      "Изучи построение изображений в тонких линзах. Определи фокусное расстояние собирающей линзы.",
    category: "optics",
    difficulty: "medium",
    isNew: true,
    component: null,
    duration: "18 мин",
    objectives: [
      "Построить изображения в линзе",
      "Определить фокусное расстояние",
      "Изучить формулу тонкой линзы",
    ],
    physicsLaw: "1/f = 1/d₀ + 1/dᵢ",
  },
  {
    id: "6",
    title: "Свободное падение",
    titleEn: "Free Fall",
    description:
      "Изучи равноускоренное движение тела под действием силы тяжести. Измерь ускорение свободного падения.",
    category: "mechanics",
    difficulty: "easy",
    isNew: false,
    component: null,
    duration: "8 мин",
    objectives: [
      "Изучить равноускоренное движение",
      "Измерить ускорение g",
      "Построить графики s(t) и v(t)",
    ],
    physicsLaw: "h = ½gt²",
  },
  {
    id: "7",
    title: "Закон Архимеда",
    titleEn: "Archimedes' Principle",
    description:
      "Исследуй силу Архимеда и условия плавания тел. Определи плотность неизвестного тела.",
    category: "mechanics",
    difficulty: "hard",
    isNew: false,
    component: null,
    duration: "25 мин",
    objectives: [
      "Измерить силу Архимеда",
      "Изучить условия плавания",
      "Определить плотность тела",
    ],
    physicsLaw: "F = ρgV",
  },
  {
    id: "8",
    title: "Тепловое расширение",
    titleEn: "Thermal Expansion",
    description:
      "Изучи тепловое расширение твёрдых тел и жидкостей. Определи коэффициент линейного расширения.",
    category: "thermodynamics",
    difficulty: "hard",
    isNew: true,
    component: null,
    duration: "22 мин",
    objectives: [
      "Измерить тепловое расширение",
      "Определить коэффициент расширения",
      "Изучить разные материалы",
    ],
    physicsLaw: "ΔL = αL₀ΔT",
  },
];

export const CATEGORIES: {
  id: ExperimentCategory;
  label: string;
  icon: string;
  count: number;
}[] = [
  { id: "mechanics", label: "Механика", icon: "sports-kabaddi", count: 5 },
  { id: "electricity", label: "Электричество", icon: "bolt", count: 1 },
  { id: "optics", label: "Оптика", icon: "visibility", count: 1 },
  { id: "thermodynamics", label: "Термодинамика", icon: "whatshot", count: 1 },
];

export const RECOMMENDED_IDS = ["1", "3", "5"];
