import { 
  BodyMetric, 
  Stat, 
  CaloriesData, 
  TrainingRecord 
} from '../types';

// ==================== 模拟数据 ====================

const mockBodyMetrics: BodyMetric[] = [
  { 
    id: '1', 
    label: '体重', 
    value: '72.5', 
    unit: 'kg', 
    color: '#3498db',
    trend: 'down',
    trendValue: 2.5
  },
  { 
    id: '2', 
    label: '体脂率', 
    value: '18.5', 
    unit: '%', 
    color: '#2ecc71',
    trend: 'down',
    trendValue: 1.2
  },
  { 
    id: '3', 
    label: 'BMI', 
    value: '23.4', 
    unit: '', 
    color: '#f39c12',
    trend: 'neutral',
    trendValue: 0
  },
  { 
    id: '4', 
    label: '肌肉量', 
    value: '35.2', 
    unit: 'kg', 
    color: '#9b59b6',
    trend: 'up',
    trendValue: 1.8
  },
];

const mockStats: Stat[] = [
  { 
    id: '1', 
    label: '今日步数', 
    value: 8542, 
    unit: '步', 
    icon: '👟',
    trend: 'up',
    trendValue: 15
  },
  { 
    id: '2', 
    label: '今日消耗', 
    value: 485, 
    unit: 'kcal', 
    icon: '🔥',
    trend: 'up',
    trendValue: 8
  },
  { 
    id: '3', 
    label: '运动时长', 
    value: 45, 
    unit: '分钟', 
    icon: '⏱️',
    trend: 'neutral',
    trendValue: 0
  },
  { 
    id: '4', 
    label: '本周训练', 
    value: 5, 
    unit: '次', 
    icon: '🏋️',
    trend: 'up',
    trendValue: 25
  },
];

const mockCaloriesData: CaloriesData[] = [
  { date: '周一', calories: 420, target: 500, percentage: 84 },
  { date: '周二', calories: 580, target: 500, percentage: 116 },
  { date: '周三', calories: 390, target: 500, percentage: 78 },
  { date: '周四', calories: 650, target: 500, percentage: 130 },
  { date: '周五', calories: 480, target: 500, percentage: 96 },
  { date: '周六', calories: 720, target: 500, percentage: 144 },
  { date: '周日', calories: 550, target: 500, percentage: 110 },
];

const mockTrainingRecords: TrainingRecord[] = [
  { 
    id: '1', 
    name: '力量训练', 
    type: '力量', 
    calories: 350, 
    duration: 60, 
    date: '2026-04-28',
    intensity: 'high',
    notes: '重点训练胸部和背部'
  },
  { 
    id: '2', 
    name: '有氧跑步', 
    type: '有氧', 
    calories: 450, 
    duration: 45, 
    date: '2026-04-27',
    intensity: 'medium'
  },
  { 
    id: '3', 
    name: '瑜伽拉伸', 
    type: '柔韧性', 
    calories: 180, 
    duration: 40, 
    date: '2026-04-26',
    intensity: 'low',
    notes: '恢复性训练'
  },
  { 
    id: '4', 
    name: 'HIIT训练', 
    type: '高强度', 
    calories: 520, 
    duration: 30, 
    date: '2026-04-25',
    intensity: 'high'
  },
  { 
    id: '5', 
    name: '游泳训练', 
    type: '有氧', 
    calories: 480, 
    duration: 50, 
    date: '2026-04-24',
    intensity: 'medium'
  },
];

// ==================== 数据接口定义 ====================

export interface DashboardData {
  bodyMetrics: BodyMetric[];
  stats: Stat[];
  caloriesData: CaloriesData[];
  trainingRecords: TrainingRecord[];
  lastUpdated: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code?: string;
  };
  timestamp: string;
}

// ==================== 模拟网络延迟 ====================

/**
 * 模拟网络延迟
 * @param minMs 最小延迟（毫秒）
 * @param maxMs 最大延迟（毫秒）
 */
const simulateDelay = (minMs: number = 500, maxMs: number = 2000): Promise<void> => {
  const delay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
  return new Promise(resolve => setTimeout(resolve, delay));
};

/**
 * 模拟随机错误
 * @param errorRate 错误概率（0-1）
 */
const simulateRandomError = (errorRate: number = 0.1): void => {
  if (Math.random() < errorRate) {
    const errors = [
      { message: '网络连接失败，请检查网络连接', code: 'NETWORK_ERROR' },
      { message: '服务器响应超时，请稍后重试', code: 'TIMEOUT_ERROR' },
      { message: '数据获取失败，请稍后重试', code: 'DATA_ERROR' },
      { message: '服务器繁忙，请稍后再试', code: 'SERVER_BUSY' }
    ];
    const randomError = errors[Math.floor(Math.random() * errors.length)];
    const error = new Error(randomError.message) as Error & { code?: string };
    error.code = randomError.code;
    throw error;
  }
};

// ==================== API 方法 ====================

/**
 * 获取所有仪表盘数据
 * @param signal AbortSignal 用于取消请求
 */
export const fetchDashboardData = async (
  signal?: AbortSignal
): Promise<DashboardData> => {
  // 检查是否已取消
  if (signal?.aborted) {
    const error = new Error('请求已取消') as Error & { code?: string };
    error.code = 'ABORT_ERROR';
    throw error;
  }

  // 模拟网络延迟
  await simulateDelay(800, 1500);

  // 检查是否已取消
  if (signal?.aborted) {
    const error = new Error('请求已取消') as Error & { code?: string };
    error.code = 'ABORT_ERROR';
    throw error;
  }

  // 模拟随机错误
  simulateRandomError(0.1);

  // 返回数据
  return {
    bodyMetrics: mockBodyMetrics,
    stats: mockStats,
    caloriesData: mockCaloriesData,
    trainingRecords: mockTrainingRecords,
    lastUpdated: new Date().toISOString()
  };
};

/**
 * 获取身体数据
 */
export const fetchBodyMetrics = async (): Promise<BodyMetric[]> => {
  await simulateDelay(300, 800);
  simulateRandomError(0.05);
  return mockBodyMetrics;
};

/**
 * 获取统计数据
 */
export const fetchStats = async (): Promise<Stat[]> => {
  await simulateDelay(300, 800);
  simulateRandomError(0.05);
  return mockStats;
};

/**
 * 获取热量消耗数据
 */
export const fetchCaloriesData = async (): Promise<CaloriesData[]> => {
  await simulateDelay(400, 1000);
  simulateRandomError(0.05);
  return mockCaloriesData;
};

/**
 * 获取训练记录
 */
export const fetchTrainingRecords = async (): Promise<TrainingRecord[]> => {
  await simulateDelay(300, 800);
  simulateRandomError(0.05);
  return mockTrainingRecords;
};

/**
 * 刷新数据（模拟）
 */
export const refreshData = async (): Promise<DashboardData> => {
  // 刷新时延迟稍短
  await simulateDelay(500, 1000);
  return {
    bodyMetrics: mockBodyMetrics,
    stats: mockStats,
    caloriesData: mockCaloriesData,
    trainingRecords: mockTrainingRecords,
    lastUpdated: new Date().toISOString()
  };
};

// ==================== 错误处理工具 ====================

/**
 * 获取用户友好的错误消息
 * @param error 错误对象
 * @param defaultMessage 默认消息
 */
export const getUserFriendlyErrorMessage = (
  error: unknown,
  defaultMessage: string = '加载数据时发生错误'
): string => {
  if (error instanceof Error) {
    // 检查是否有 code 属性
    const errorWithCode = error as Error & { code?: string };
    
    switch (errorWithCode.code) {
      case 'NETWORK_ERROR':
        return '网络连接失败，请检查您的网络连接后重试';
      case 'TIMEOUT_ERROR':
        return '服务器响应超时，请稍后重试';
      case 'ABORT_ERROR':
        return '请求已取消';
      case 'SERVER_BUSY':
        return '服务器繁忙，请稍后再试';
      default:
        return error.message || defaultMessage;
    }
  }
  
  if (typeof error === 'string') {
    return error;
  }
  
  return defaultMessage;
};

/**
 * 检查错误是否可重试
 */
export const isErrorRetryable = (error: unknown): boolean => {
  if (error instanceof Error) {
    const errorWithCode = error as Error & { code?: string };
    // ABORT_ERROR 不应该重试
    return errorWithCode.code !== 'ABORT_ERROR';
  }
  return true;
};
