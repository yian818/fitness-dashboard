import React from 'react';
import { TrainingRecord } from '../types';

interface TrainingListProps {
  title: string;
  records: TrainingRecord[];
}

const TrainingList: React.FC<TrainingListProps> = ({ title, records }) => {
  // 格式化日期
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', { 
      month: 'short', 
      day: 'numeric',
      weekday: 'short'
    });
  };

  // 格式化时长
  const formatDuration = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes}分钟`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}小时${mins}分钟` : `${hours}小时`;
  };

  return (
    <div className="card">
      <h2 className="card-title">
        <span>🏋️</span> {title}
      </h2>
      <ul className="training-list">
        {records.map((record) => (
          <li key={record.id} className="training-item">
            <div className="training-info">
              <h3>{record.name}</h3>
              <p>{record.type} · {formatDate(record.date)} · {formatDuration(record.duration)}</p>
            </div>
            <div className="training-meta">
              <div className="training-calories">{record.calories} kcal</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TrainingList;
