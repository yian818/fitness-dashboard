import React from 'react';
import { StatsCardProps } from '../types';
import { CardWrapper } from './common';

const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  stats, 
  columns = 2,
  isLoading = false,
  error = null
}) => {
  // 根据列数生成网格类名
  const gridColsClass = columns === 1 
    ? 'grid-cols-1' 
    : columns === 2 
      ? 'grid-cols-2' 
      : 'grid-cols-3';

  return (
    <CardWrapper 
      title={title} 
      icon="📈" 
      isLoading={isLoading} 
      error={error}
    >
      <div className={`grid ${gridColsClass} gap-4 stats-grid`}>
        {stats.map((stat) => (
          <div key={stat.id} className="stat-card">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label} ({stat.unit})</div>
            {stat.trend && stat.trendValue !== undefined && (
              <div className={`stat-trend trend-${stat.trend}`}>
                {stat.trend === 'up' ? '↑' : stat.trend === 'down' ? '↓' : '→'} 
                {Math.abs(stat.trendValue)}%
              </div>
            )}
          </div>
        ))}
      </div>
    </CardWrapper>
  );
};

export default StatsCard;
