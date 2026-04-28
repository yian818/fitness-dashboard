import React from 'react';
import { BodyDataCardProps } from '../types';
import { CardWrapper } from './common';

const BodyDataCard: React.FC<BodyDataCardProps> = ({ 
  title, 
  metrics, 
  isLoading = false,
  error = null
}) => {
  return (
    <CardWrapper 
      title={title} 
      icon="📊" 
      isLoading={isLoading} 
      error={error}
    >
      <div className="body-card">
        {metrics.map((metric) => (
          <div key={metric.id} className="body-metric">
            <div className="metric-info">
              <div className="metric-label">{metric.label}</div>
              {metric.trend && metric.trendValue !== undefined && (
                <div className={`metric-trend trend-${metric.trend}`}>
                  {metric.trend === 'up' ? '↑' : metric.trend === 'down' ? '↓' : '→'} 
                  {Math.abs(metric.trendValue)}%
                </div>
              )}
            </div>
            <div className="metric-value" style={{ color: metric.color }}>
              {metric.value} <span className="metric-unit">{metric.unit}</span>
            </div>
          </div>
        ))}
      </div>
    </CardWrapper>
  );
};

export default BodyDataCard;
