import React from 'react';
import { TrainingListProps } from '../types';
import { CardWrapper } from './common';

const TrainingList: React.FC<TrainingListProps> = ({ 
  title, 
  records, 
  maxItems = 10,
  isLoading = false,
  error = null
}) => {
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

  // 限制显示的记录数
  const displayRecords = records.slice(0, maxItems);

  // 强度标签和颜色
  const getIntensityInfo = (intensity?: 'low' | 'medium' | 'high') => {
    const info = {
      low: { label: '低强度', color: '#27ae60' },
      medium: { label: '中等强度', color: '#f39c12' },
      high: { label: '高强度', color: '#e74c3c' }
    };
    return intensity ? info[intensity] : null;
  };

  return (
    <CardWrapper 
      title={title} 
      icon="🏋️" 
      isLoading={isLoading} 
      error={error}
    >
      {displayRecords.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <p className="empty-message">暂无训练记录</p>
        </div>
      ) : (
        <ul className="training-list">
          {displayRecords.map((record) => {
            const intensityInfo = getIntensityInfo(record.intensity);
            return (
              <li key={record.id} className="training-item">
                <div className="training-info">
                  <div className="training-header">
                    <h3 className="training-name">{record.name}</h3>
                    {intensityInfo && (
                      <span 
                        className="intensity-badge" 
                        style={{ backgroundColor: intensityInfo.color }}
                      >
                        {intensityInfo.label}
                      </span>
                    )}
                  </div>
                  <p className="training-details">
                    {record.type} · {formatDate(record.date)} · {formatDuration(record.duration)}
                  </p>
                  {record.notes && (
                    <p className="training-notes">{record.notes}</p>
                  )}
                </div>
                <div className="training-meta">
                  <div className="training-calories">{record.calories} <span className="kcal">kcal</span></div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </CardWrapper>
  );
};

export default TrainingList;
