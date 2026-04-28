import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import { LoadingState } from '../types';

/**
 * 请求配置选项
 */
interface FetchOptions {
  /** 是否自动执行请求 */
  autoFetch?: boolean;
  /** 防抖延迟时间（毫秒） */
  debounceDelay?: number;
  /** 请求超时时间（毫秒） */
  timeout?: number;
  /** 最大重试次数 */
  maxRetries?: number;
  /** 重试延迟时间（毫秒） */
  retryDelay?: number;
  /** 是否启用缓存 */
  cache?: boolean;
  /** 缓存时间（毫秒） */
  cacheTime?: number;
  /** 请求成功回调 */
  onSuccess?: (data: any) => void;
  /** 请求失败回调 */
  onError?: (error: Error) => void;
  /** 请求完成回调（无论成功失败） */
  onComplete?: () => void;
}

/**
 * 缓存条目
 */
interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

/**
 * 全局缓存
 */
const fetchCache = new Map<string, CacheEntry<any>>();

/**
 * 数据获取 hook
 * @param fetcher 数据获取函数
 * @param options 配置选项
 */
function useFetch<T, Args extends any[] = []>(
  fetcher: (...args: Args) => Promise<T>,
  options: FetchOptions = {}
) {
  const {
    autoFetch = true,
    debounceDelay = 0,
    timeout = 10000,
    maxRetries = 0,
    retryDelay = 1000,
    cache = false,
    cacheTime = 5 * 60 * 1000, // 5分钟
    onSuccess,
    onError,
    onComplete
  } = options;

  // 状态管理
  const [data, setData] = useState<T | null>(null);
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [error, setError] = useState<Error | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  // 引用
  const abortControllerRef = useRef<AbortController | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isMountedRef = useRef(true);
  const isFetchingRef = useRef(false);

  // 生成缓存键
  const cacheKey = useMemo(() => {
    return fetcher.toString();
  }, [fetcher]);

  // 检查缓存
  const getFromCache = useCallback((): T | null => {
    if (!cache) return null;
    
    const entry = fetchCache.get(cacheKey);
    if (!entry) return null;
    
    const now = Date.now();
    if (now - entry.timestamp > cacheTime) {
      fetchCache.delete(cacheKey);
      return null;
    }
    
    return entry.data;
  }, [cache, cacheKey, cacheTime]);

  // 设置缓存
  const setToCache = useCallback((data: T) => {
    if (!cache) return;
    
    fetchCache.set(cacheKey, {
      data,
      timestamp: Date.now()
    });
  }, [cache, cacheKey]);

  // 清除定时器
  const clearTimers = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
  }, []);

  // 取消请求
  const cancel = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    clearTimers();
  }, [clearTimers]);

  // 执行请求
  const executeFetch = useCallback(
    async (...args: Args): Promise<T | null> => {
      // 防止重复请求
      if (isFetchingRef.current) {
        console.warn('请求正在进行中，已忽略重复请求');
        return null;
      }

      // 检查缓存
      const cachedData = getFromCache();
      if (cachedData) {
        setData(cachedData);
        setLoadingState('succeeded');
        return cachedData;
      }

      // 设置请求状态
      isFetchingRef.current = true;
      setLoadingState('loading');
      setError(null);

      // 创建 AbortController
      abortControllerRef.current = new AbortController();

      try {
        // 设置超时
        if (timeout > 0) {
          timeoutRef.current = setTimeout(() => {
            if (abortControllerRef.current) {
              abortControllerRef.current.abort();
            }
          }, timeout);
        }

        // 执行请求
        const result = await fetcher(...args);

        // 检查组件是否已卸载
        if (!isMountedRef.current) {
          return null;
        }

        // 成功处理
        setData(result);
        setLoadingState('succeeded');
        setError(null);
        setRetryCount(0);
        
        // 设置缓存
        setToCache(result);
        
        // 调用成功回调
        if (onSuccess) {
          onSuccess(result);
        }

        return result;
      } catch (err) {
        // 检查是否是取消请求
        if (err instanceof Error && err.name === 'AbortError') {
          console.log('请求已取消');
          isFetchingRef.current = false;
          return null;
        }

        // 错误处理
        const error = err instanceof Error ? err : new Error('未知错误');
        
        // 重试逻辑
        if (retryCount < maxRetries) {
          setRetryCount(prev => prev + 1);
          isFetchingRef.current = false;
          
          // 延迟后重试
          await new Promise(resolve => setTimeout(resolve, retryDelay));
          
          if (isMountedRef.current) {
            return executeFetch(...args);
          }
          return null;
        }

        // 最终失败
        if (isMountedRef.current) {
          setError(error);
          setLoadingState('failed');
          setRetryCount(0);
          
          if (onError) {
            onError(error);
          }
        }
        
        return null;
      } finally {
        clearTimers();
        isFetchingRef.current = false;
        
        if (onComplete && isMountedRef.current) {
          onComplete();
        }
      }
    },
    [
      fetcher,
      timeout,
      maxRetries,
      retryDelay,
      retryCount,
      getFromCache,
      setToCache,
      clearTimers,
      onSuccess,
      onError,
      onComplete
    ]
  );

  // 防抖的请求执行
  const debouncedFetch = useCallback(
    (...args: Args) => {
      if (debounceDelay > 0) {
        // 清除之前的定时器
        if (debounceTimerRef.current) {
          clearTimeout(debounceTimerRef.current);
        }
        
        // 设置新的定时器
        debounceTimerRef.current = setTimeout(() => {
          executeFetch(...args);
        }, debounceDelay);
      } else {
        // 不防抖，直接执行
        executeFetch(...args);
      }
    },
    [executeFetch, debounceDelay]
  );

  // 重新获取数据
  const refetch = useCallback(
    (...args: Args) => {
      // 清除缓存
      if (cache) {
        fetchCache.delete(cacheKey);
      }
      // 重置重试计数
      setRetryCount(0);
      // 执行请求
      return debouncedFetch(...args);
    },
    [debouncedFetch, cache, cacheKey]
  );

  // 重置状态
  const reset = useCallback(() => {
    cancel();
    setData(null);
    setLoadingState('idle');
    setError(null);
    setRetryCount(0);
  }, [cancel]);

  // 自动执行请求
  useEffect(() => {
    if (autoFetch) {
      debouncedFetch();
    }
    
    return () => {
      isMountedRef.current = false;
      cancel();
    };
  }, []);

  // 计算派生状态
  const isLoading = loadingState === 'loading';
  const isSuccess = loadingState === 'succeeded';
  const isError = loadingState === 'failed';
  const isIdle = loadingState === 'idle';

  return {
    // 数据
    data,
    error,
    
    // 状态
    loadingState,
    isLoading,
    isSuccess,
    isError,
    isIdle,
    
    // 重试信息
    retryCount,
    isRetrying: retryCount > 0 && isLoading,
    
    // 方法
    fetch: debouncedFetch,
    refetch,
    cancel,
    reset
  };
}

/**
 * 清除所有缓存
 */
function clearFetchCache() {
  fetchCache.clear();
}

/**
 * 清除指定缓存
 * @param key 缓存键
 */
function invalidateCache(key: string) {
  fetchCache.delete(key);
}

export { 
  useFetch, 
  clearFetchCache, 
  invalidateCache,
  type FetchOptions 
};
