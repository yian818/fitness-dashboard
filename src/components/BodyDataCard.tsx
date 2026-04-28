import React from 'react';
import { BodyMetric } from '../types';

interface BodyDataCardProps {
  title: string;
  metrics: BodyMetric[];
}

const BodyDataCard: React.FC<BodyDataCardProps> = ({ title, metrics }) => {
  return (
    <div className="card">
      <h2 className="card-title">
        <span>📊</span> {title}
      </h2>
      <div className="body-card">
        {metrics.map((metric) => (
          <div key={metric.id} className="body-metric">
            <div className="metric-label">{metric.label}</div>
            <div className="metric-value">{metric.value} {metric.unit}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BodyDataCard;
