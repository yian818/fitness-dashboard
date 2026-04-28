import React, { useState, useEffect } from 'react';
import BodyDataCard from './components/BodyDataCard';
import StatsCard from './components/StatsCard';
import CaloriesChart from './components/CaloriesChart';
import TrainingList from './components/TrainingList';
import { 
  BodyMetric, 
  Stat, 
  CaloriesData, 
  TrainingRecord,
  LoadingState
} from './types';

// 模拟数据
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

function App() {
  // 状态管理
  const [bodyMetrics, setBodyMetrics] = useState<BodyMetric[]>([]);
  const [stats, setStats] = useState<Stat[]>([]);
  const [caloriesData, setCaloriesData] = useState<CaloriesData[]>([]);
  const [trainingRecords, setTrainingRecords] = useState<TrainingRecord[]>([]);
  
  // 加载状态
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [error, setError] = useState<string | null>(null);

  // 模拟数据加载
  useEffect(() => {
    const loadData = async () => {
      setLoadingState('loading');
      setError(null);

      try {
        // 模拟网络延迟
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // 模拟随机错误 (10% 概率)
        if (Math.random() < 0.1) {
          throw new Error('网络连接失败，请稍后重试');
        }

        // 设置数据
        setBodyMetrics(mockBodyMetrics);
        setStats(mockStats);
        setCaloriesData(mockCaloriesData);
        setTrainingRecords(mockTrainingRecords);
        
        setLoadingState('succeeded');
      } catch (err) {
        setError(err instanceof Error ? err.message : '加载数据时发生错误');
        setLoadingState('failed');
      }
    };

    loadData();
  }, []);

  // 重新加载数据
  const handleRetry = () => {
    const loadData = async () => {
      setLoadingState('loading');
      setError(null);

      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setBodyMetrics(mockBodyMetrics);
        setStats(mockStats);
        setCaloriesData(mockCaloriesData);
        setTrainingRecords(mockTrainingRecords);
        
        setLoadingState('succeeded');
      } catch (err) {
        setError(err instanceof Error ? err.message : '加载数据时发生错误');
        setLoadingState('failed');
      }
    };

    loadData();
  };

  const isLoading = loadingState === 'loading';

  return (
    <div className="app-container">
      {/* 头部 */}
      <header className="dashboard-header">
        <h1 className="dashboard-title">健身数据仪表盘</h1>
        <p className="dashboard-subtitle">追踪您的健身进度，实现健康目标</p>
        
        {/* 状态提示 */}
        {loadingState === 'failed' && error && (
          <div className="error-banner">
            <span className="error-icon">⚠️</span>
            <span className="error-text">{error}</span>
            <button onClick={handleRetry} className="retry-link">
              重新加载
            </button>
          </div>
        )}
        
        {loadingState === 'loading' && (
          <div className="loading-banner">
            <div className="small-spinner"></div>
            <span>正在加载数据...</span>
          </div>
        )}
      </header>

      {/* 主内容区域 */}
      <main className="dashboard-main">
        <div className="grid-container">
          {/* 运动统计 */}
          <StatsCard 
            title="今日统计" 
            stats={stats} 
            columns={2}
            isLoading={isLoading}
            error={loadingState === 'failed' ? error : null}
          />

          {/* 身体数据 */}
          <BodyDataCard 
            title="身体数据" 
            metrics={bodyMetrics}
            isLoading={isLoading}
            error={loadingState === 'failed' ? error : null}
          />

          {/* 热量消耗图表 - 折线图 */}
          <CaloriesChart 
            title="本周热量消耗趋势" 
            data={caloriesData}
            chartType="line"
            showTarget={true}
            height={320}
            isLoading={isLoading}
            error={loadingState === 'failed' ? error : null}
          />

          {/* 训练记录列表 */}
          <TrainingList 
            title="最近训练记录" 
            records={trainingRecords}
            maxItems={5}
            isLoading={isLoading}
            error={loadingState === 'failed' ? error : null}
          />

          {/* 热量消耗图表 - 柱状图 */}
          <CaloriesChart 
            title="每日热量对比" 
            data={caloriesData}
            chartType="bar"
            showTarget={true}
            height={280}
            isLoading={isLoading}
            error={loadingState === 'failed' ? error : null}
          />
        </div>
      </main>

      {/* 页脚 */}
      <footer className="dashboard-footer">
        <p>© 2026 健身数据仪表盘 | 让健康触手可及</p>
      </footer>
    </div>
  );
}

export default App;
