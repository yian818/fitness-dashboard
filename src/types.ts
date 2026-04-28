// 通用类型
export interface BaseCardProps {
  title: string;
  isLoading?: boolean;
  error?: string | null;
}

// 身体数据指标类型
export interface BodyMetric {
  id: string;
  label: string;
  value: string | number;
  unit: string;
  progress?: number;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: number;
  color: string;
}

// 运动统计类型
export interface Stat {
  id: string;
  label: string;
  value: number;
  unit: string;
  icon: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: number;
}

// 热量消耗数据类型
export interface CaloriesData {
  date: string;
  calories: number;
  target: number;
  percentage?: number;
}

// 训练记录类型
export interface TrainingRecord {
  id: string;
  name: string;
  type: string;
  calories: number;
  duration: number;
  date: string;
  intensity?: 'low' | 'medium' | 'high';
  notes?: string;
}

// 图表类型
export type ChartType = 'line' | 'bar' | 'area';

// 组件 Props 类型
export interface BodyDataCardProps extends BaseCardProps {
  metrics: BodyMetric[];
}

export interface StatsCardProps extends BaseCardProps {
  stats: Stat[];
  columns?: number;
}

export interface CaloriesChartProps extends BaseCardProps {
  data: CaloriesData[];
  chartType?: ChartType;
  showTarget?: boolean;
  height?: number;
}

export interface TrainingListProps extends BaseCardProps {
  records: TrainingRecord[];
  maxItems?: number;
}

// 加载状态类型
export type LoadingState = 'idle' | 'loading' | 'succeeded' | 'failed';

// 错误类型
export interface AppError {
  message: string;
  code?: string;
}
