export interface BodyMetric {
  id: string;
  label: string;
  value: string;
  unit: string;
  progress?: number;
  color: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  unit: string;
  icon: string;
}

export interface CaloriesData {
  date: string;
  calories: number;
  target: number;
}

export interface TrainingRecord {
  id: string;
  name: string;
  type: string;
  calories: number;
  duration: number;
  date: string;
}
