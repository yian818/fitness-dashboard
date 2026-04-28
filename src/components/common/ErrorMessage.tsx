import React from 'react';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  showRetry?: boolean;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ 
  message, 
  onRetry, 
  showRetry = false 
}) => {
  return (
    <div className="error-container">
      <div className="error-icon">⚠️</div>
      <p className="error-message">{message}</p>
      {showRetry && onRetry && (
        <button 
          onClick={onRetry} 
          className="retry-button"
        >
          重新加载
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
