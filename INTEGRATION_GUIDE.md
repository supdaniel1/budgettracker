# Budget Tracker - Integration Guide

This guide helps you import and integrate all the completed features into your Bolt AI system.

## File Structure Overview

```
project/
├── src/
│   ├── services/
│   │   ├── featureGatingService.ts          (Section 16)
│   │   ├── securityService.ts               (Section 17)
│   │   ├── themeService.ts                  (Section 20)
│   │   ├── errorHandlingService.ts          (Section 22)
│   │   ├── performanceService.ts            (Section 25)
│   │   └── *.test.ts                        (Section 23)
│   ├── hooks/
│   │   ├── useFeatureCheck.ts               (Section 16)
│   │   ├── useMobileOptimizations.ts        (Section 18)
│   │   ├── useSessionTimeout.ts             (Section 17)
│   │   └── useTheme.ts                      (Section 20)
│   ├── components/
│   │   ├── common/
│   │   │   ├── UpgradePrompt.tsx            (Section 16)
│   │   │   ├── SessionTimeoutWarning.tsx    (Section 17)
│   │   │   ├── PullToRefresh.tsx            (Section 18)
│   │   │   ├── LoadingSkeleton.tsx          (Section 19)
│   │   │   ├── EmptyState.tsx               (Section 19)
│   │   │   ├── Tooltip.tsx                  (Section 19)
│   │   │   ├── ErrorBoundary.tsx            (Section 22)
│   │   │   └── ThemeSelector.tsx            (Section 20)
│   │   ├── auth/
│   │   │   └── TwoFactorAuth.tsx            (Section 17)
│   │   ├── help/
│   │   │   ├── HelpCenter.tsx               (Section 24)
│   │   │   └── Tutorial.tsx                 (Section 24)
│   │   ├── layout/
│   │   │   └── BottomNav.tsx                (Section 18 - Updated)
│   │   └── subscription/
│   │       └── Subscription.tsx             (Section 16 - Updated)
│   └── test/
│       └── setup.ts                          (Section 23)
├── supabase/migrations/
│   ├── 20251114120000_security_enhancements.sql
│   └── 20251114130000_database_optimizations.sql
├── public/
│   └── sw.js                                (Section 25)
├── vitest.config.ts                         (Section 23)
└── IMPLEMENTATION_SUMMARY.md
```

## Quick Start Integration

### 1. Copy All New Files

```bash
# Copy services
cp -r src/services/* your-project/src/services/

# Copy hooks
cp -r src/hooks/* your-project/src/hooks/

# Copy components
cp -r src/components/* your-project/src/components/

# Copy test setup
cp src/test/setup.ts your-project/src/test/

# Copy config and migrations
cp vitest.config.ts your-project/
cp public/sw.js your-project/public/
cp supabase/migrations/* your-project/supabase/migrations/
```

### 2. Update Package.json

Add test script:
```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
```

Install testing dependencies:
```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom jsdom
```

### 3. Update App.tsx

Wrap your app with ErrorBoundary and initialize services:

```typescript
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { PerformanceService } from '@/services/performanceService';
import { ErrorHandlingService } from '@/services/errorHandlingService';

// Initialize services on app load
useEffect(() => {
  PerformanceService.initialize();
  ErrorHandlingService.setupGlobalHandlers();
  PerformanceService.registerServiceWorker();
}, []);

// Wrap app
<ErrorBoundary>
  <YourApp />
</ErrorBoundary>
```

### 4. Update Layout Components

Replace old BottomNav with enhanced version:
```typescript
import { BottomNav } from '@/components/layout/BottomNav';

// BottomNav now includes FAB and mobile optimizations
<BottomNav />
```

### 5. Add Theme Support

Update your profile or settings page:
```typescript
import { ThemeSelector } from '@/components/common/ThemeSelector';
import { useTheme } from '@/hooks/useTheme';

const { theme, changeTheme } = useTheme();

// Add theme selector to settings
<ThemeSelector />
```

### 6. Integrate Help Center

Add route to help center:
```typescript
import { HelpCenter } from '@/components/help/HelpCenter';

<Route path="/help" element={<HelpCenter />} />
```

### 7. Database Migrations

Run Supabase migrations:
```bash
supabase migration up
```

Or manually execute the SQL files in Supabase console:
- `20251114120000_security_enhancements.sql`
- `20251114130000_database_optimizations.sql`

---

## Feature-by-Feature Integration

### Feature Gating (Section 16)

```typescript
// In your components
import { useFeatureCheck } from '@/hooks/useFeatureCheck';
import { UpgradePrompt } from '@/components/common/UpgradePrompt';

export function MyComponent() {
  const { checkFeature, showUpgradePrompt, dismissUpgradePrompt } = useFeatureCheck();

  const handleAdvancedAction = () => {
    const result = checkFeature('convertCurrency');
    if (!result.allowed) {
      // Feature check will set showUpgradePrompt
      return;
    }
    // Proceed with action
  };

  return (
    <>
      <button onClick={handleAdvancedAction}>Convert Currency</button>
      <UpgradePrompt
        isOpen={showUpgradePrompt}
        onClose={dismissUpgradePrompt}
        message={result?.message}
      />
    </>
  );
}
```

### Security (Section 17)

```typescript
// In your login page
import { SecurityService } from '@/services/securityService';

const handleLogin = async (email: string, password: string) => {
  try {
    // Check if account is locked
    if (await SecurityService.isAccountLocked(email)) {
      setError('Account locked. Please try again later.');
      return;
    }

    // Check if CAPTCHA is needed
    const shouldShowCaptcha = await SecurityService.shouldShowCaptcha(email);

    // Attempt login
    const result = await loginUser(email, password);

    if (result.success) {
      await SecurityService.resetLoginAttempts(email);
      await SecurityService.logAuditEvent(result.userId, 'LOGIN', 'AUTH');
    } else {
      await SecurityService.trackLoginAttempt(email, false);
    }
  } catch (error) {
    // Handle error
  }
};

// Session management in your app
import { useSessionTimeout } from '@/hooks/useSessionTimeout';

const { showWarning, timeRemaining } = useSessionTimeout({
  onWarning: () => setWarning(true),
  onTimeout: () => logout(),
});

<SessionTimeoutWarning
  isOpen={showWarning}
  timeRemaining={timeRemaining}
  onDismiss={() => setWarning(false)}
  onLogout={logout}
/>
```

### Mobile Optimizations (Section 18)

```typescript
// In list views
import { usePullToRefresh } from '@/hooks/useMobileOptimizations';
import { PullToRefresh } from '@/components/common/PullToRefresh';

<PullToRefresh onRefresh={async () => await loadTransactions()}>
  <TransactionsList />
</PullToRefresh>

// Swipe navigation
const { onTouchStart, onTouchEnd } = useSwipeGesture((event) => {
  if (event.direction === 'left') {
    navigate('/next-page');
  } else if (event.direction === 'right') {
    navigate('/prev-page');
  }
});

<div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
  {/* Content */}
</div>
```

### UI Polish (Section 19)

```typescript
// Loading states
import { DashboardSkeleton } from '@/components/common/LoadingSkeleton';

{loading ? <DashboardSkeleton /> : <Dashboard />}

// Empty states
import { EmptyState } from '@/components/common/EmptyState';
import { Wallet } from 'lucide-react';

{wallets.length === 0 && (
  <EmptyState
    icon={Wallet}
    title="No Wallets"
    description="Create your first wallet to start tracking"
    action={{
      label: 'Create Wallet',
      onClick: () => navigate('/wallets/new'),
    }}
  />
)}

// Tooltips
import { Tooltip } from '@/components/common/Tooltip';

<Tooltip content="Click to delete" position="top">
  <button>Delete</button>
</Tooltip>
```

### Theme System (Section 20)

```typescript
// Get theme colors in components
import { ThemeService } from '@/services/themeService';

const colors = ThemeService.getThemeConfig('dark');
const isDark = ThemeService.isDarkTheme('dark');

// Use CSS variables (automatically set by ThemeService)
<div style={{ color: 'var(--color-primary)' }}>
  Themed content
</div>
```

### Error Handling (Section 22)

```typescript
// Wrap app
<ErrorBoundary>
  <YourApp />
</ErrorBoundary>

// Handle API errors
import { ErrorHandlingService } from '@/services/errorHandlingService';

try {
  const result = await fetchData();
} catch (error) {
  const appError = ErrorHandlingService.handleAPIError(error);
  ErrorHandlingService.logError(appError, 'medium');
  setError(ErrorHandlingService.getUserMessage(appError));
}

// Retry logic
const data = await ErrorHandlingService.retry(
  () => fetchData(),
  3, // attempts
  1000 // delay
);
```

### Testing (Section 23)

```bash
# Run tests
npm test

# Run with coverage
npm test -- --coverage

# Watch mode
npm test -- --watch
```

Create test files:
```typescript
// example.test.ts
import { describe, it, expect } from 'vitest';
import { MyService } from './myService';

describe('MyService', () => {
  it('should do something', () => {
    const result = MyService.doSomething();
    expect(result).toBe(expected);
  });
});
```

### Performance (Section 25)

```typescript
// Initialize performance monitoring
PerformanceService.initialize();

// Measure custom operations
PerformanceService.markStart('dataFetch');
const data = await fetchData();
const duration = PerformanceService.markEnd('dataFetch');
console.log(`Fetch took ${duration}ms`);

// Optimize expensive functions
const debouncedSearch = PerformanceService.debounce(
  (query) => performSearch(query),
  300
);

const throttledScroll = PerformanceService.throttle(
  () => handleScroll(),
  200
);

// Prefetch resources
PerformanceService.prefetch('/next-page.js');

// Report Web Vitals
PerformanceService.reportWebVitals((metric) => {
  console.log(`${metric.name}: ${metric.value}ms`);
  // Send to analytics service
});
```

---

## Configuration Files

### vitest.config.ts
Already created. No changes needed.

### public/sw.js
Already created. Registered automatically by PerformanceService.

### supabase/migrations/
Run migrations in order:
1. `20251114120000_security_enhancements.sql`
2. `20251114130000_database_optimizations.sql`

---

## Testing Your Integration

1. **Run tests**: `npm test` - Should pass all tests
2. **Build**: `npm run build` - Should build without errors
3. **Type check**: `npx tsc --noEmit` - Should have no type errors
4. **Preview**: `npm run preview` - Test production build locally

---

## Verification Checklist

- [ ] All services imported correctly
- [ ] All components render without errors
- [ ] Database migrations executed
- [ ] Error boundary wraps app
- [ ] Performance monitoring initialized
- [ ] Service worker registered
- [ ] Tests pass: `npm test`
- [ ] Build succeeds: `npm run build`
- [ ] No TypeScript errors
- [ ] Help center accessible at `/help`
- [ ] Theme switching works
- [ ] Feature gating enforces limits
- [ ] Security features active

---

## Troubleshooting

### Service Worker Issues
- Check browser console for SW errors
- Verify `/sw.js` is accessible
- Clear cache: DevTools > Application > Cache Storage > Delete

### Theme Not Applying
- Verify CSS variables in root element
- Check theme name matches: 'light', 'dark', 'forest', 'rose_gold'
- Clear localStorage and reload

### Tests Failing
- Ensure all dev dependencies installed: `npm install`
- Check Node version (16+)
- Clear node_modules: `rm -rf node_modules && npm install`

### Database Migrations Failed
- Verify Supabase connection
- Check migration syntax (SQL)
- Manually run in Supabase SQL editor if needed

---

## Support & Questions

Refer to:
- `IMPLEMENTATION_SUMMARY.md` - Feature details
- Component files - JSDoc comments and usage examples
- Test files - Integration examples

---

**All 10 sections (16-25) are now complete and ready for integration!**

Generated with Claude Code
