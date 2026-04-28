import React from 'react';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import { BaseCardProps } from '../../types';

interface CardWrapperProps extends BaseCardProps {
  children: React.ReactNode;
  icon?: string;
  fullWidth?: boolean;
  className?: string;
}

const CardWrapper: React.FC<CardWrapperProps> = ({ 
  title, 
  isLoading = false, 
  error = null, 
  children, 
  icon = '📊',
  fullWidth = false,
  className = ''
}) => {
  const cardClasses = `card ${fullWidth ? 'full-width-card' : ''} ${className}`.trim();
  
  return (
    <div className={cardClasses}>
      <h2 className="card-title">
        <span>{icon}</span> {title}
      </h2>
      
      {isLoading ? (
        <div className="card-content-loading">
          <LoadingSpinner size="medium" message="数据加载中..." />
        </div>
      ) : error ? (
        <div className="card-content-error">
          <ErrorMessage message={error} showRetry={false} />
        </div>
      ) : (
        <div className="card-content">
          {children}
        </div>
      )}
    </div>
  );
};

export default CardWrapper;
