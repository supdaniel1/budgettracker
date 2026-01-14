export interface AppError {
  code: string;
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: Date;
  metadata?: Record<string, any>;
}

class ErrorHandlingService {
  private errorLog: AppError[] = [];

  createError(
    code: string,
    message: string,
    severity: AppError['severity'] = 'medium',
    metadata?: Record<string, any>
  ): AppError {
    return {
      code,
      message,
      severity,
      timestamp: new Date(),
      metadata,
    };
  }

  logError(error: AppError): void {
    this.errorLog.push(error);
    
    // Log to console
    const logMethod = error.severity === 'critical' || error.severity === 'high' ? 'error' : 'warn';
    console[logMethod](`[${error.severity.toUpperCase()}] ${error.code}: ${error.message}`, error.metadata);

    // Keep only last 100 errors
    if (this.errorLog.length > 100) {
      this.errorLog = this.errorLog.slice(-100);
    }
  }

  handleError(error: any, defaultMessage: string = 'An error occurred'): AppError {
    let appError: AppError;

    if (error.response) {
      // API error
      appError = this.createError(
        'API_ERROR',
        error.response.data?.message || defaultMessage,
        'medium',
        { status: error.response.status, data: error.response.data }
      );
    } else if (error.request) {
      // Network error
      appError = this.createError(
        'NETWORK_ERROR',
        'Network error. Please check your connection.',
        'high'
      );
    } else if (error instanceof Error) {
      // JS error
      appError = this.createError(
        'JS_ERROR',
        error.message,
        'medium',
        { stack: error.stack }
      );
    } else {
      // Unknown error
      appError = this.createError(
        'UNKNOWN_ERROR',
        defaultMessage,
        'medium',
        { error }
      );
    }

    this.logError(appError);
    return appError;
  }

  async retry<T>(
    fn: () => Promise<T>,
    maxAttempts: number = 3,
    delayMs: number = 1000
  ): Promise<T> {
    let lastError: any;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;
        if (attempt < maxAttempts) {
          await new Promise(resolve => setTimeout(resolve, delayMs * attempt));
        }
      }
    }

    throw lastError;
  }

  getErrors(): AppError[] {
    return [...this.errorLog];
  }

  clearErrors(): void {
    this.errorLog = [];
  }

  isOnline(): boolean {
    return navigator.onLine;
  }

  exportErrorLog(): string {
    return JSON.stringify(this.errorLog, null, 2);
  }
}

export const errorHandlingService = new ErrorHandlingService();
