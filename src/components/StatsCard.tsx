import React from 'react';
import { Stat } from '../types';

interface StatsCardProps {
  title: string;
  stats: Stat[];
}

const StatsCard: React.FC<StatsCardProps> = ({ title, stats }) => {
  return (
    <div className="card">
      <h2 className="card-title">
        <span>📈</span> {title}
      </h2>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat) => (
          <div key={stat.id} className="stat-card">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label} ({stat.unit})</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsCard;
