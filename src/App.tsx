import React from 'react';
import BodyDataCard from './components/BodyDataCard';
import StatsCard from './components/StatsCard';
import CaloriesChart from './components/CaloriesChart';
import TrainingList from './components/TrainingList';
import { BodyMetric, Stat, CaloriesData, TrainingRecord } from './types';

// 模拟数据
const bodyMetrics: BodyMetric[] = [
  { id: '1', label: '体重', value: '72.5', unit: 'kg', color: '#3498db' },
  { id: '2', label: '体脂率', value: '18.5', unit: '%', color: '#2ecc71' },
  { id: '3', label: 'BMI', value: '23.4', unit: '', color: '#f39c12' },
  { id: '4', label: '肌肉量', value: '35.2', unit: 'kg', color: '#9b59b6' },
];

const stats: Stat[] = [
  { id: '1', label: '今日步数', value: 8542, unit: '步', icon: '👟' },
  { id: '2', label: '今日消耗', value: 485, unit: 'kcal', icon: '🔥' },
  { id: '3', label: '运动时长', value: 45, unit: '分钟', icon: '⏱️' },
  { id: '4', label: '本周训练', value: 5, unit: '次', icon: '🏋️' },
];

const caloriesData: CaloriesData[] = [
  { date: '周一', calories: 420, target: 500 },
  { date: '周二', calories: 580, target: 500 },
  { date: '周三', calories: 390, target: 500 },
  { date: '周四', calories: 650, target: 500 },
  { date: '周五', calories: 480, target: 500 },
  { date: '周六', calories: 720, target: 500 },
  { date: '周日', calories: 550, target: 500 },
];

const trainingRecords: TrainingRecord[] = [
  { id: '1', name: '力量训练', type: '力量', calories: 350, duration: 60, date: '2026-04-28' },
  { id: '2', name: '有氧跑步', type: '有氧', calories: 450, duration: 45, date: '2026-04-27' },
  { id: '3', name: '瑜伽拉伸', type: '柔韧性', calories: 180, duration: 40, date: '2026-04-26' },
  { id: '4', name: 'HIIT训练', type: '高强度', calories: 520, duration: 30, date: '2026-04-25' },
  { id: '5', name: '游泳训练', type: '有氧', calories: 480, duration: 50, date: '2026-04-24' },
];

function App() {
  return (
    <div className="container">
      {/* 头部 */}
      <div className="header">
        <h1>健身数据仪表盘</h1>
        <p>追踪您的健身进度，实现健康目标</p>
      </div>

      {/* 运动统计 */}
      <StatsCard title="今日统计" stats={stats} />

      {/* 身体数据 */}
      <BodyDataCard title="身体数据" metrics={bodyMetrics} />

      {/* 热量消耗图表 */}
      <CaloriesChart title="本周热量消耗趋势" data={caloriesData} chartType="line" />

      {/* 训练记录列表 */}
      <TrainingList title="最近训练记录" records={trainingRecords} />
    </div>
  );
}

export default App;
