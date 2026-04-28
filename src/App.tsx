import React, { useCallback, useMemo, useRef } from 'react';
import BodyDataCard from './components/BodyDataCard';
import StatsCard from './components/StatsCard';
import CaloriesChart from './components/CaloriesChart';
import TrainingList from './components/TrainingList';
import { 
  useFetch, 
  useDebouncedCallback 
} from './hooks';
import { 
  fetchDashboardData, 
  getUserFriendlyErrorMessage,
  isErrorRetryable,
  type DashboardData
} from './services';
import { LoadingState } from './types';

function App() {
  // 引用用于追踪组件是否已挂载
  const isMountedRef = useRef(true);

  // 使用 useFetch hook 获取数据
  const {
    data: dashboardData,
    error: fetchError,
    loadingState,
    isLoading,
    isError,
    isSuccess,
    isRetrying,
    refetch,
    cancel
  } = useFetch<DashboardData>(
    async () => {
      // 这里可以传入 AbortSignal 来支持取消请求
      // 在真实场景中，fetchDashboardData 会接收 signal 参数
      return fetchDashboardData();
    },
    {
      autoFetch: true,
      timeout: 15000,
      maxRetries: 2,
      retryDelay: 1000,
      cache: true,
      cacheTime: 5 * 60 * 1000, // 5分钟缓存
      onSuccess: (data) => {
        console.log('数据加载成功:', data.lastUpdated);
      },
      onError: (error) => {
        console.error('数据加载失败:', error);
      },
      onComplete: () => {
        console.log('请求完成');
      }
    }
  );

  // 防抖的刷新函数（防止快速连续点击）
  const debouncedRefresh = useDebouncedCallback(
    useCallback(() => {
      // 执行刷新前取消正在进行的请求
      cancel();
      // 重新获取数据（清除缓存）
      refetch();
    }, [cancel, refetch]),
    500, // 500ms 防抖
    { leading: true, trailing: false } // 立即执行第一次，后续点击忽略
  );

  // 处理重试
  const handleRetry = useCallback(() => {
    if (isError && fetchError) {
      if (isErrorRetryable(fetchError)) {
        debouncedRefresh.debouncedFn();
      } else {
        console.warn('此错误不可重试');
      }
    } else {
      debouncedRefresh.debouncedFn();
    }
  }, [isError, fetchError, debouncedRefresh]);

  // 处理下拉刷新
  const handlePullToRefresh = useCallback(() => {
    // 下拉刷新不使用防抖
    cancel();
    refetch();
  }, [cancel, refetch]);

  // 派生数据（使用 useMemo 优化性能）
  const { bodyMetrics, stats, caloriesData, trainingRecords, lastUpdated } = useMemo(() => {
    return {
      bodyMetrics: dashboardData?.bodyMetrics || [],
      stats: dashboardData?.stats || [],
      caloriesData: dashboardData?.caloriesData || [],
      trainingRecords: dashboardData?.trainingRecords || [],
      lastUpdated: dashboardData?.lastUpdated
    };
  }, [dashboardData]);

  // 获取用户友好的错误消息
  const userFriendlyError = useMemo(() => {
    if (fetchError) {
      return getUserFriendlyErrorMessage(fetchError);
    }
    return null;
  }, [fetchError]);

  // 格式化最后更新时间
  const formattedLastUpdated = useMemo(() => {
    if (!lastUpdated) return null;
    
    const date = new Date(lastUpdated);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }, [lastUpdated]);

  // 计算状态消息
  const getStatusMessage = useCallback(() => {
    if (isRetrying) {
      return `正在重试... (第 ${isRetrying ? 1 : 0} 次)`;
    }
    if (isLoading) {
      return '正在加载数据...';
    }
    if (isSuccess && formattedLastUpdated) {
      return `最后更新: ${formattedLastUpdated}`;
    }
    return null;
  }, [isRetrying, isLoading, isSuccess, formattedLastUpdated]);

  return (
    <div className="app-container">
      {/* 头部 */}
      <header className="dashboard-header">
        <div className="header-content">
          <h1 className="dashboard-title">健身数据仪表盘</h1>
          <p className="dashboard-subtitle">追踪您的健身进度，实现健康目标</p>
        </div>
        
        {/* 状态信息 */}
        <div className="status-bar">
          {getStatusMessage() && (
            <div className={`status-message ${isLoading || isRetrying ? 'status-loading' : ''}`}>
              {isLoading || isRetrying ? (
                <>
                  <div className="small-spinner"></div>
                  <span>{getStatusMessage()}</span>
                </>
              ) : (
                <span className="status-success">{getStatusMessage()}</span>
              )}
            </div>
          )}
          
          {/* 刷新按钮 */}
          <button
            onClick={handleRetry}
            disabled={isLoading || isRetrying}
            className={`refresh-button ${isLoading || isRetrying ? 'disabled' : ''}`}
            aria-label="刷新数据"
            title={isLoading ? '正在加载...' : '刷新数据'}
          >
            {isLoading || isRetrying ? (
              <div className="button-spinner"></div>
            ) : (
              <span className="refresh-icon">🔄</span>
            )}
            <span className="refresh-text">
              {isRetrying ? '重试中...' : isLoading ? '加载中...' : '刷新'}
            </span>
          </button>
        </div>
        
        {/* 错误提示 */}
        {isError && userFriendlyError && (
          <div className="error-banner" role="alert">
            <div className="error-content">
              <span className="error-icon">⚠️</span>
              <span className="error-text">{userFriendlyError}</span>
              
              {isErrorRetryable(fetchError) && (
                <button
                  onClick={handleRetry}
                  disabled={isLoading}
                  className="retry-button-inline"
                >
                  重试
                </button>
              )}
            </div>
            
            {/* 关闭按钮 */}
            <button
              onClick={() => {
                // 可以添加关闭错误提示的逻辑
                console.log('关闭错误提示');
              }}
              className="error-close-button"
              aria-label="关闭错误提示"
            >
              ✕
            </button>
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
            error={isError ? userFriendlyError : null}
          />

          {/* 身体数据 */}
          <BodyDataCard 
            title="身体数据" 
            metrics={bodyMetrics}
            isLoading={isLoading}
            error={isError ? userFriendlyError : null}
          />

          {/* 热量消耗图表 - 折线图 */}
          <CaloriesChart 
            title="本周热量消耗趋势" 
            data={caloriesData}
            chartType="line"
            showTarget={true}
            height={320}
            isLoading={isLoading}
            error={isError ? userFriendlyError : null}
          />

          {/* 训练记录列表 */}
          <TrainingList 
            title="最近训练记录" 
            records={trainingRecords}
            maxItems={5}
            isLoading={isLoading}
            error={isError ? userFriendlyError : null}
          />

          {/* 热量消耗图表 - 柱状图 */}
          <CaloriesChart 
            title="每日热量对比" 
            data={caloriesData}
            chartType="bar"
            showTarget={true}
            height={280}
            isLoading={isLoading}
            error={isError ? userFriendlyError : null}
          />
        </div>
      </main>

      {/* 页脚 */}
      <footer className="dashboard-footer">
        <div className="footer-content">
          <p>© 2026 健身数据仪表盘 | 让健康触手可及</p>
          
          {/* 下拉刷新提示 */}
          <button
            onClick={handlePullToRefresh}
            className="pull-to-refresh-button"
            title="下拉刷新"
          >
            <span>↓</span> 下拉刷新数据
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
