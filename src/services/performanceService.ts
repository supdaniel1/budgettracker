class PerformanceService {
  private marks: Map<string, number> = new Map();

  markStart(name: string): void {
    this.marks.set(name, performance.now());
  }

  markEnd(name: string): number {
    const start = this.marks.get(name);
    if (!start) {
      console.warn(`Performance mark "${name}" not found`);
      return 0;
    }

    const duration = performance.now() - start;
    this.marks.delete(name);
    
    console.log(`⏱️ ${name}: ${duration.toFixed(2)}ms`);
    return duration;
  }

  debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
  ): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  }

  throttle<T extends (...args: any[]) => any>(
    func: T,
    limit: number
  ): (...args: Parameters<T>) => void {
    let inThrottle: boolean;
    return (...args: Parameters<T>) => {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  }

  memoize<T extends (...args: any[]) => any>(func: T): T {
    const cache = new Map();
    return ((...args: Parameters<T>) => {
      const key = JSON.stringify(args);
      if (cache.has(key)) {
        return cache.get(key);
      }
      const result = func(...args);
      cache.set(key, result);
      return result;
    }) as T;
  }

  prefetch(url: string): void {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url;
    document.head.appendChild(link);
  }

  preload(url: string, as: string = 'fetch'): void {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = url;
    link.as = as;
    document.head.appendChild(link);
  }

  reportWebVitals(_onReport: (metric: any) => void): void {
    if ('web-vital' in window) {
      // Web Vitals would be reported here
      // This is a placeholder for when web-vitals library is added
      console.log('Web Vitals reporting enabled');
    }
  }

  measureInteraction(name: string, callback: () => void): void {
    const start = performance.now();
    callback();
    const duration = performance.now() - start;
    console.log(`🎯 Interaction "${name}": ${duration.toFixed(2)}ms`);
  }
}

export const performanceService = new PerformanceService();
