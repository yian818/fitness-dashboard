import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * 防抖 hook
 * @param value 需要防抖的值
 * @param delay 延迟时间（毫秒）
 * @returns 防抖后的值
 */
function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

/**
 * 防抖回调 hook
 * @param callback 需要防抖的回调函数
 * @param delay 延迟时间（毫秒）
 * @param options 配置选项
 * @returns 防抖后的回调函数
 */
function useDebouncedCallback<T extends (...args: any[]) => any>(
  callback: T,
  delay: number = 300,
  options: { leading?: boolean; trailing?: boolean } = { leading: false, trailing: true }
) {
  const callbackRef = useRef<T>(callback);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastCallTimeRef = useRef<number>(0);

  // 更新引用
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  // 清除定时器
  const cancel = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // 立即调用
  const flush = useCallback(() => {
    cancel();
    return callbackRef.current();
  }, [cancel]);

  // 防抖函数
  const debouncedFn = useCallback(
    (...args: Parameters<T>) => {
      const now = Date.now();
      const isLeading = options.leading && now - lastCallTimeRef.current > delay;
      
      lastCallTimeRef.current = now;

      // 立即执行（leading 模式）
      if (isLeading && !timeoutRef.current) {
        return callbackRef.current(...args);
      }

      // 清除之前的定时器
      cancel();

      // 设置新的定时器
      if (options.trailing) {
        timeoutRef.current = setTimeout(() => {
          timeoutRef.current = null;
          callbackRef.current(...args);
        }, delay);
      }
    },
    [delay, options, cancel]
  );

  // 组件卸载时清除定时器
  useEffect(() => {
    return () => {
      cancel();
    };
  }, [cancel]);

  return {
    debouncedFn,
    cancel,
    flush
  };
}

export { useDebounce, useDebouncedCallback };
